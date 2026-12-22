package com.beyondthemap.service;

import com.beyondthemap.config.AppProperties;
import com.beyondthemap.model.TripInquiry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.stream.Collectors;

/**
 * Sends (1) a notification to the owner for every new trip request and
 * (2) a confirmation to the visitor. Disabled by default (app.mail.enabled=false),
 * in which case messages are only logged.
 */
@Service
public class MailService {

    private static final Logger log = LoggerFactory.getLogger(MailService.class);

    private final JavaMailSender sender;
    private final AppProperties props;

    public MailService(JavaMailSender sender, AppProperties props) {
        this.sender = sender;
        this.props = props;
    }

    /** Subject and body of an email. */
    record Mail(String subject, String body) {
    }

    @Async
    public void sendInquiryEmails(TripInquiry i) {
        Mail owner = ownerNotification(i);
        send(props.mail().notifyTo(), i.getEmail(), owner.subject(), owner.body());

        Mail visitor = visitorConfirmation(i);
        send(i.getEmail(), props.mail().notifyTo(), visitor.subject(), visitor.body());
    }

    /** Notification to the owner. Always in English; it says which language to reply in. */
    static Mail ownerNotification(TripInquiry i) {
        String reply = i.getLang() == TripInquiry.Lang.RO ? "Romanian (ro)" : "English (en)";
        return new Mail(
                "New trip request from " + i.getName() + " [" + i.getLang().code() + "]",
                """
                New "Plan my trip" request (#%d)

                Reply in:     %s
                Name:         %s
                Email:        %s
                Phone:        %s
                Destinations: %s
                Dates:        %s -> %s
                Travellers:   %d
                Budget:       %s
                Style:        %s
                Package:      %s

                Message:
                %s
                """.formatted(i.getId(), reply, i.getName(), i.getEmail(), orDash(i.getPhone()), destinations(i),
                        orDash(i.getTravelFrom()), orDash(i.getTravelTo()), i.getTravelers(), i.getBudget(),
                        i.getTravelStyle(), orDash(i.getTravelPackage()), orDash(i.getMessage())));
    }

    /**
     * Automatic confirmation to the visitor, in the language they used on the site.
     * Sent to the address they typed in the form; replies go to the owner (notify-to).
     */
    static Mail visitorConfirmation(TripInquiry i) {
        if (i.getLang() == TripInquiry.Lang.RO) {
            return new Mail(
                    "Călătoria ta a început deja ✨",
                    """
                    Bună, %s,

                    Călătoria ta a început deja. ✨

                    Mulțumesc că mi-ai împărtășit visul tău. Îți scriu în 48-72 de ore,
                    ca să începem să-l transformăm într-o călătorie care te reprezintă.

                    Cu drag,
                    Beyond the Map
                    """.formatted(i.getName()));
        }
        return new Mail(
                "Your journey has already begun ✨",
                """
                Hi %s,

                Your journey has already begun. ✨

                Thank you for sharing your dream with me. I'll be in touch within 48-72 hours
                to start turning it into a trip that feels like you.

                With love,
                Beyond the Map
                """.formatted(i.getName()));
    }

    private void send(String to, String replyTo, String subject, String body) {
        if (!props.mail().enabled()) {
            log.info("[mail disabled] to={} subject={}", to, subject);
            return;
        }
        try {
            SimpleMailMessage m = new SimpleMailMessage();
            m.setFrom(props.mail().from());
            m.setTo(to);
            m.setReplyTo(replyTo);
            m.setSubject(subject);
            m.setText(body);
            sender.send(m);
        } catch (MailException e) {
            // The inquiry is already saved; a mail failure must not fail the request.
            log.error("Could not send mail to {}: {}", to, e.getMessage());
        }
    }

    /** Destination list for the owner; "other" is replaced by what the visitor typed. */
    static String destinations(TripInquiry i) {
        String list = i.getDestinations() == null ? "" : i.getDestinations();
        String other = i.getOtherDestination();
        if (other == null || other.isBlank()) return orDash(list);
        return Arrays.stream(list.split(","))
                .map(s -> s.equals("other") ? "other: " + other : s)
                .collect(Collectors.joining(","));
    }

    private static String orDash(Object o) {
        return o == null || o.toString().isBlank() ? "-" : o.toString();
    }
}
