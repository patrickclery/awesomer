# awesome-opensource-email

> Awesome Opensource Email Resources

[Home](../README.md) | [Live site ↗](https://patrickclery.com/awesomer/l/opensource-email/) | [Source ↗](https://github.com/Mindbaz/awesome-opensource-email)

## Top 10 Trending

| # | Repo | Stars | 7d | 30d | 90d |
|---|------|-------|----|-----|-----|
| 1 | [Stalwart](../r/stalwartlabs~mail-server.md) | 17,255 | +244 | +840 | +2,419 |
| 2 | [Listmonk](../r/knadh~listmonk.md) | 24,851 | +97 | +403 | +1,260 |
| 3 | [MailPit](../r/axllent~mailpit.md) | 11,287 | +55 | +252 | +824 |
| 4 | [Bulwark Webmail](../r/bulwarkmail~webmail.md) | 1,782 | +47 | +228 | +579 |
| 5 | [Himalaya](../r/soywod~himalaya.md) | 7,929 | +43 | +224 | +589 |
| 6 | [Mautic](../r/mautic~mautic.md) | 11,284 | +32 | +171 | +722 |
| 7 | [Mailu](../r/mailu~mailu.md) | 7,703 | +28 | +68 | +178 |
| 8 | [disposable-email-domains](../r/disposable-email-domains~disposable-email-domains.md) | 5,915 | +28 | +152 | +386 |
| 9 | [Docker Mailserver](../r/docker-mailserver~docker-mailserver.md) | 19,828 | +24 | +68 | +949 |
| 10 | [SimpleLogin](../r/simple-login~app.md) | 7,225 | +19 | +74 | +213 |

## Table of Contents

- [CLI](#cli)
- [Complete Email Server](#complete-email-server)
- [DMARC](#dmarc)
- [Disposable emails domain list](#disposable-emails-domain-list)
- [Email Builder & Visual Editing Component](#email-builder-visual-editing-component)
- [Email Testing Application](#email-testing-application)
- [Email Verification](#email-verification)
- [Forwarding](#forwarding)
- [Framework](#framework)
- [Groupware / Webmail](#groupware-webmail)
- [IMAP/POP Server](#imappop-server)
- [Inbound - Mail Parser](#inbound---mail-parser)
- [JMAP Server & others](#jmap-server-others)
- [Library](#library)
- [Marketing Platform](#marketing-platform)
- [Newsletter Platform](#newsletter-platform)
- [Other](#other)
- [Privacy](#privacy)
- [Reputation](#reputation)
- [SMTP Server](#smtp-server)
- [SMTP Testing](#smtp-testing)
- [SPAM Filtering](#spam-filtering)
- [Security Check](#security-check)
- [Templating](#templating)

## CLI

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Himalaya](../r/soywod~himalaya.md) | CLI to manage emails | 7,929 | +43 |

[Back to top](#awesome-opensource-email)

## Complete Email Server

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Stalwart](../r/stalwartlabs~mail-server.md) | All-in-one Mail & Collaboration server. Secure, scalable and fluent in every protocol (IMAP, JMAP, SMTP, CalDAV, CardDAV | 17,255 | +244 |
| [Mailu](../r/mailu~mailu.md) | Insular email distribution - mail server as Docker images | 7,703 | +28 |
| [Docker Mailserver](../r/docker-mailserver~docker-mailserver.md) | Production-ready fullstack but simple mail server running inside a container. | 19,828 | +24 |
| [Mox](../r/mjl-~mox.md) | modern full-featured open source secure mail server for low-maintenance self-hosted email | 6,024 | +17 |
| [Forward Email](../r/forwardemail~forwardemail.net.md) | Open-source, privacy-focused email service for custom domains. Free email forwarding, encrypted mailboxes (IMAP/POP3), S | 1,747 | +4 |
| [Mailinabox](../r/mail-in-a-box~mailinabox.md) | Mail-in-a-Box helps individuals take back control of their email by defining a one-click, easy-to-deploy SMTP+everything | 15,494 | +3 |
| [Erooster Email Server](https://github.com/erooster-mail/erooster) | A mail suite written in rust meant to be easy to use. | 61 | +0 |
| [Excision-Mail](https://github.com/Excision-Mail/Excision-Mail) | Fullstack, security focused, personal mail server based on OpenSMTPD for OpenBSD | 161 | +0 |
| [Zimbra Open Source Edition](../r/zimbra~zm-build.md) | zm-build for Zimbra Collaboration Suite, FOSS Edition | 253 | +0 |

[Back to top](#awesome-opensource-email)

## DMARC

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [parsedmarc](../r/domainaware~parsedmarc.md) | A Python package and CLI for parsing aggregate and forensic DMARC reports | 1,329 | +2 |
| [DMARC Analyzer](https://github.com/dmarc-analyzer-net/DmarcAnalyzerApp) | Open-source, self-hosted DMARC monitoring for agencies — unlimited domains, automatic report ingestion, no per-domain pr | 33 | +1 |
| [checkdmarc](../r/domainaware~checkdmarc.md) | A parser for SPF and DMARC DNS records | 332 | +0 |
| [dmarc-report-converter](https://github.com/tierpod/dmarc-report-converter) | Convert dmarc reports from xml to human-readable formats | 284 | +0 |
| [dmarc-report-reader](https://github.com/jaimepaslart/dmarc-report-reader) | Lecteur de rapports DMARC agrégés (XML) en TypeScript, sans dépendance. Démo : monscoresecurite.fr/outils/lecteur-rappor | 0 | +0 |
| [dmarc-rua](https://github.com/domaincanary/dmarc-rua) | DMARC RUA aggregate report parser and MIME attachment extraction for Deno, Workers, and Node | 2 | +0 |
| [dmarcpulse-cli](https://github.com/karimdjermoun-svg/dmarcpulse-cli) | Zero-dependency CLI & GitHub Action for live DMARC, SPF 10-lookup, DKIM, BIMI & MTA-STS DNS verification via DMARCPulse. | 0 |  |
| [DmarcSrg](../r/liuch~dmarc-srg.md) | A php parser, viewer and summary report generator for incoming DMARC reports. | 304 | +0 |
| [dmarcts-report-parser](../r/techsneeze~dmarcts-report-parser.md) | A Perl based tool to parse DMARC reports from an IMAP mailbox or from the filesystem, and insert the information into a  | 244 | +0 |
| [Open DMARC Analyzer](https://github.com/userjack6880/Open-DMARC-Analyzer) | Open DMARC Analyzer is an Open Source DMARC Report Analyzer to be used with DMARC reports that have been parsed by John  | 273 | +0 |
| [Viesti-Reports](../r/antedebaas~viesti-reports.md) | DMARC & SMTP-TLS Reports processor and visualizer and BIMI file hoster | 117 | +0 |

[Back to top](#awesome-opensource-email)

## Disposable emails domain list

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [disposable-email-domains](../r/disposable-email-domains~disposable-email-domains.md) | a list of disposable email domains | 5,915 | +28 |
| [disposable](../r/disposable~disposable.md) | A list of disposable/temporary email address domains | 1,508 | +4 |
| [disposable-email-domain-list](../r/groundcat~disposable-email-domain-list.md) | A list of disposable email domains, cleaned and validated by scanning MX records. | 110 | +0 |
| [disposable-email-domains (another one too)](https://github.com/kslr/disposable-email-domains) | Anti-cheating, temporary (disposable/throwaway) email list | 30 | +0 |
| [disposable-email-domains (another one)](https://github.com/amieiro/disposable-email-domains) | Disposable email domain lists, used in disposable email services, generated every quarter of an hour, in txt and JSON fo | 89 | +0 |
| [disposable-email-domains (Verifly)](https://github.com/james-sib/disposable-email-domains) | Daily-refreshed open dataset of disposable, role-based, and dead-MX email domains. Multiple formats (txt/json). Kept fre | 0 | +0 |
| [email_data](https://github.com/fnando/email_data) | This project is a compilation of datasets related to emails. Includes disposable emails, disposable domains, and free em | 37 | +0 |

[Back to top](#awesome-opensource-email)

## Email Builder & Visual Editing Component

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [GrapesJS](../r/artf~grapesjs.md) | Free and Open source Web Builder Framework. Next generation tool for building templates without coding | 26,546 | +13 |
| [maily.to](../r/arikchakma~maily.to.md) | Craft beautiful emails effortlessly with Maily, the powerful email editor that ensures impeccable communication across a | 4,053 | +5 |
| [email-builder-js](../r/usewaypoint~email-builder-js.md) | A free and open-source block-based email template builder. | 1,798 | +3 |
| [emailmd](../r/unmta~emailmd.md) | Render markdown into email-safe HTML | 1,405 | +3 |
| [MySigMail Card](../r/mysigmail~card.md) | Open source drag & drop builder for HTML emails that hold together in every inbox | 440 | +2 |
| [React Email Editor](../r/unlayer~react-email-editor.md) | Drag-n-Drop Email Editor Component for React.js | 5,268 | +2 |
| [Easy Email](../r/zalify~easy-email.md) | Easy Email Editor is a feature-rich, top open-source SaaS email editor based on React and MJML. | 2,981 | +1 |
| [LePatron](https://github.com/Badsender-com/LePatron.email) | LePatron is an opensource email builder allowing to industrialize your email template production. Build tailor made emai | 91 | +1 |
| [email-builder-wysiwyg](https://github.com/stefanraath3/email-builder-wysiwyg) | A Resend Template-style WYSIWYG email editor with Notion-like editing that generates email-safe React Email templates. | 6 | +0 |
| [mdx-to-email](https://github.com/getvero/mdx-to-email) | Convert MDX files to HTML emails, fast! | 6 | +0 |
| [Mosaico](../r/voidlabs~mosaico.md) | Mosaico - Responsive Email Template Editor | 1,782 | +0 |
| [Paperbits emails](https://github.com/paperbits/paperbits-emails) | This repository contains editors and generators for email templates. | 73 | +0 |
| [Vue Email Editor](../r/unlayer~vue-email-editor.md) | Drag-n-Drop Email Editor Component for Vue.js | 662 | +0 |
| [Drag-and-Drop-Email-Designer](../r/sendwithses~drag-and-drop-email-designer.md) | Free, open source, HTML email template editor and no code designer. | 2,313 | -1 |

[Back to top](#awesome-opensource-email)

## Email Testing Application

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Maildev](../r/maildev~maildev.md) | 📫 SMTP Server + Web Interface for viewing and testing emails during development. | 6,177 | +5 |
| [Opentrashmail](../r/hascheksolutions~opentrashmail.md) | Open Source standalone trashmail solution that ships its own mail server | 978 | +3 |
| [SMTP4dev](../r/rnwood~smtp4dev.md) | smtp4dev - the fake smtp email server for development and testing | 4,053 | +1 |
| [Blackhole](https://github.com/kura/blackhole) | Blackhole is an MTA written on top of asyncio, utilising async and await statements that dumps all mail it receives to / | 61 | +0 |
| [inbox-otp](https://github.com/stavares843/inbox-otp) | Free, local email testing for end-to-end tests: wait for the sign-in, reset or verification email a test triggered and p | 0 | +0 |
| [TestMSG](https://github.com/yaroslaff/testmsg) | Generate/send RFC-compliant e-mail messages. DKIM signed (optionally). Can send over SSL/TLS with authentication. Gmail. | 7 | +0 |
| [Inbucket](../r/inbucket~inbucket.md) | Disposable webmail server (similar to Mailinator) with built in SMTP, POP3, RESTful servers; no DB required. | 2,319 | -1 |

[Back to top](#awesome-opensource-email)

## Email Verification

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Email-Verifier](../r/aftership~email-verifier.md) | ✅ A Go library for email verification without sending any emails. | 1,677 | +4 |
| [Truemail](../r/truemail-rb~truemail.md) | 🚀 Configurable framework agnostic plain Ruby 📨 email validator/verifier. Verify email via Regex, DNS, SMTP and even mo | 1,303 | +2 |
| [Mailchecker](../r/fgribreau~mailchecker.md) | 📫 Cross-language temporary (disposable/throwaway) email detection library. Covers 55 734+ fake email providers. | 1,929 | +1 |
| [BounceLens go-email-check](https://github.com/bouncelens/go-email-check) | Go library: check email addresses for typos, disposable domains and dead domains. No API key. By bouncelens.com | 1 | +0 |
| [CustomerOS MailSherpa](https://github.com/customeros/mailsherpa) | CLI to verify an if an email address is deliverable.  Uses SMTP to validate email addresses without sending an email. | 27 | +0 |
| [email-check-lite](https://github.com/tidybytetools/email-check-lite) | Check email lists before you send: shape, mail server (MX), throwaway inboxes, shared inboxes and typos. Free twin of a  | 0 | +0 |
| [email-validator-js](https://github.com/devmehq/email-validator-js) | Verify email address checking MX records, and SMTP connection, check for disposable email addresses and free email provi | 107 | +0 |
| [EmailValidator](../r/egulias~emailvalidator.md) | PHP Email address validator | 11,641 | +0 |
| [python-email-validator](../r/joshdata~python-email-validator.md) | A robust email syntax and deliverability validation library for Python. | 1,465 | +0 |
| [Selfsend - email-sanitizer-api](https://github.com/SelfSend/email-sanitizer-api) | A high-performance and secure REST/GraphQL API built with Rust, MongoDB & Redis for cleaning email subscriber lists. Mai | 8 | +0 |
| [validate-email](../r/centminmod~validate-emails.md) | Self-hosted email verification script to clean up bad invalid email address lists. Supports various commercial email ver | 104 | +0 |

[Back to top](#awesome-opensource-email)

## Forwarding

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Anonaddy](../r/anonaddy~anonaddy.md) | Anonymous email forwarding | 4,987 | +3 |

[Back to top](#awesome-opensource-email)

## Framework

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [MJML](../r/mjmlio~mjml.md) | MJML: the only framework that makes responsive email easy | 18,331 | +4 |
| [Maizzle](../r/maizzle~framework.md) | The modern email development framework. | 1,628 | +3 |

[Back to top](#awesome-opensource-email)

## Groupware / Webmail

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Bulwark Webmail](../r/bulwarkmail~webmail.md) | Self-hosted JMAP webmail for Stalwart Mail Server. Mail, calendar, contacts, and files in one client. | 1,782 | +47 |
| [Aster Mail](../r/aster-privacy~aster-mail.md) | Cross-platform encrypted email client for Aster | 154 | +9 |
| [Tutanota](../r/tutao~tutanota.md) | Tuta is an email service with a strong focus on security and privacy that lets you encrypt emails, contacts and calendar | 8,282 | +8 |
| [Roundcube](../r/roundcube~roundcubemail.md) | The Roundcube Webmail suite | 7,349 | +5 |
| [Cypht](../r/cypht-org~cypht.md) | Cypht: Lightweight Open Source webmail aggregator [PHP, JS].  Supports IMAP/SMTP, JMAP and EWS (Exchange Web Services) | 1,851 | +3 |
| [Egroupware](../r/egroupware~egroupware.md) | Web based groupware server written in PHP, forum at https://help.egroupware.org/ | 304 | +0 |

[Back to top](#awesome-opensource-email)

## IMAP/POP Server

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Dovecot](../r/dovecot~core.md) | Dovecot mail server | 1,314 | +3 |
| [James](../r/apache~james-project.md) | Emails at the heart of your business logic! | 1,058 | +2 |
| [Cyrus](../r/cyrusimap~cyrus-imapd.md) | Cyrus IMAP is an email, contacts and calendar server | 658 | +1 |

[Back to top](#awesome-opensource-email)

## Inbound - Mail Parser

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Mail-Parser](../r/spamscope~mail-parser.md) | A Python email parser built for digital forensics and security analysis. Goes beyond standard parsing to uncover hidden  | 461 | +1 |
| [Inbound SMTP to Webhook](https://github.com/sendbetter/inbound-email) | SMTP server to receive emails, parse content (including headers), store attachments in Amazon S3, and forward email cont | 77 | +0 |
| [Libratom](../r/libratom~libratom.md) | Python library and supporting utilities to parse and process PST and mbox email sources | 130 | +0 |

[Back to top](#awesome-opensource-email)

## JMAP Server & others

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Bulwark legacy-proxy](https://github.com/bulwarkmail/legacy-proxy) | JMAP server that sits in front of an existing IMAP, SMTP, ManageSieve and CardDAV stack, so JMAP clients can use any mai | 51 | +4 |
| [James](../r/apache~james-project.md) | Emails at the heart of your business logic! | 1,058 | +2 |
| [JMAP](../r/jmapio~jmap.md) | JSON Meta Application Protocol Specification (JMAP) | 1,395 | +1 |
| [JMAP Mail for Home Assistant](https://github.com/bulwarkmail/homeassistant-jmap) | Home Assistant integration for any JMAP mail server. Push-based new-mail events, sending mail, mailbox sensors and actio | 9 | +1 |
| [Bulwark JMAP Mail for WordPress](https://github.com/bulwarkmail/wordpress-jmap) | WordPress plugin that sends wp_mail() through a JMAP server such as Stalwart instead of SMTP. | 2 | +0 |
| [Gomap](https://github.com/cwinters8/gomap) | Go module for interfacing with JMAP servers | 4 | +0 |

[Back to top](#awesome-opensource-email)

## Library

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [go-mail](../r/wneessen~go-mail.md) | 📧 Easy to use, yet comprehensive library for sending mails with Go | 1,530 | +4 |
| [MailKit](../r/jstedfast~mailkit.md) | A cross-platform .NET library for IMAP, POP3, and SMTP. | 6,888 | +3 |
| [PHPMailer](../r/phpmailer~phpmailer.md) | The classic email sending library for PHP | 22,363 | +3 |
| [go-smtp](../r/emersion~go-smtp.md) | 📤 An SMTP library for Go clients and servers | 2,072 | +2 |
| [go-msgauth](../r/emersion~go-msgauth.md) | 🔏 A Go library and tools for DKIM, DMARC and Authentication-Results | 232 | +1 |
| [MimeKit](../r/jstedfast~mimekit.md) | A .NET MIME creation and parser library with support for S/MIME, PGP, DKIM, TNEF and Unix mbox spools. | 2,020 | +1 |
| [Anymail](../r/anymail~django-anymail.md) | Django email backends and webhooks for Amazon SES, Brevo, MailerSend, Mailgun, Mailjet, Mailtrap, Postmark, Postal, Rese | 1,920 | +0 |
| [ballerina-email](../r/ballerina-platform~module-ballerina-email.md) | Ballerina module to send and receive emails | 121 | +0 |
| [lettre](../r/lettre~lettre.md) | a mailer library for Rust | 2,290 | +0 |
| [mailparse](../r/staktrace~mailparse.md) | Rust library to parse mail files | 226 | +0 |
| [Nette Mail](../r/nette~mail.md) | A handy library for creating and sending emails in PHP | 492 | +0 |
| [Play-Mailer](../r/playframework~play-mailer.md) | Play mailer plugin | 252 | +0 |
| [rfc5322](https://github.com/AH64-dll/rfc5322) | Zero-dependency RFC 5322 (Internet Message Format) email address parser for Python — full ABNF grammar, strict + permiss | 0 | +0 |
| [Stampie](https://github.com/Stampie/Stampie) | Library for using online Email providers | 292 | +0 |
| [Swoosh](../r/swoosh~swoosh.md) | Compose, deliver and test your emails easily in Elixir | 1,530 | +0 |

[Back to top](#awesome-opensource-email)

## Marketing Platform

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Mautic](../r/mautic~mautic.md) | Mautic: Open Source Marketing Automation Software. | 11,284 | +32 |
| [Plunk](../r/useplunk~plunk.md) | The Open-Source Email Platform | 5,690 | +10 |
| [Sendportal](../r/mettle~sendportal.md) | Open-source self-hosted email marketing. Manage your own newsletters at a fraction of the cost.  | 2,197 | +2 |

[Back to top](#awesome-opensource-email)

## Newsletter Platform

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Listmonk](../r/knadh~listmonk.md) | High performance, self-hosted, newsletter and mailing list manager with a modern dashboard. Single binary app. | 24,851 | +97 |
| [Notifuse](../r/notifuse~notifuse.md) | Open-source, self-hosted newsletter, email marketing and transactional email platform. Visual MJML editor, Liquid templa | 2,345 | +6 |
| [Keila](../r/pentacent~keila.md) | Open Source Newsletter Tool. | 2,282 | +2 |
| [phplist3](../r/phplist~phplist3.md) | Fully functional Open Source email marketing manager for creating, sending, integrating, and analysing email campaigns a | 886 | +2 |
| [MailCarrier](../r/mailcarrierapp~mailcarrier.md) | Mailing platform with templates and logs included. | 163 | +0 |
| [Ownlist](https://github.com/pfstr/ownlist) | Ownlist: own your list. Serverless newsletter on your own Cloudflare account (Workers + D1), one-click deploy, bring you | 14 | +0 |
| [RSS2Newsletter](https://github.com/ElliotKillick/rss2newsletter) | Convert RSS/Atom feed to email newsletters | 281 | +0 |
| [Mailtrain](../r/mailtrain-org~mailtrain.md) | Self hosted newsletter app | 5,742 | -2 |

[Back to top](#awesome-opensource-email)

## Other

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Imapsync](../r/imapsync~imapsync.md) | Imapsync is an IMAP transfers tool. The purpose of imapsync is to migrate IMAP accounts or to backup IMAP accounts. IMAP | 4,236 | +8 |
| [Can I email](../r/hteumeuleu~caniemail.md) | Can I email… Support tables for HTML and CSS in emails. | 958 | +2 |
| [Premail](https://github.com/peterbe/premailer) | Turns CSS blocks into style attributes | 1,081 | +1 |
| [Email provider settings](https://github.com/Emails-help/email-providers) | The open, verified dataset of the world's email provider settings — IMAP, SMTP, autoconfig — each value cited to the pro | 0 | +0 |
| [Email-Expiration-Manager](https://github.com/Mindbaz/Email-Expiration-Manager) | Thunderbird extension for managing emails with expiration dates | 7 | +0 |
| [EMAIL.md](https://github.com/kingadow/email-design-md) | A design system for email that AI can follow: an EMAIL.md template, Figma setup checklist, design and blind-review skill | 14 | +0 |
| [Emailens Engine](https://github.com/emailens/engine) | The email compatibility engine behind Emailens, as a TypeScript library. Checks HTML, React Email, MJML and Maizzle CSS  | 21 | +0 |
| [HowToTarget.email](https://github.com/customerio/howtotarget) | Email development techniques for singling out email clients and platforms. | 57 | +0 |
| [MailFathom](https://github.com/Krzysztof318/MailFathom) | A brain for your mail: MailFathom turns IMAP mailboxes into a self-hosted, AI-native service. Mail synchronizes into you | 23 | +0 |
| [Vue-Email](../r/vue-email~vue-email.md) | 💌 Write email templates with vue | 1,088 | -1 |

[Back to top](#awesome-opensource-email)

## Privacy

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [SimpleLogin](../r/simple-login~app.md) | The SimpleLogin back-end and web app | 7,225 | +19 |

[Back to top](#awesome-opensource-email)

## Reputation

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Google Postmaster Datas](https://github.com/Mindbaz/python-gpostmaster-domains-datas) | Downloads and flattends data from Google Postmaster Tools (GPT) | 17 | +0 |
| [Python Hetrixtools Blacklist](https://github.com/Mindbaz/python-hetrixtools-blacklist) | Tool to retrieve @hetrixtools data from their API and store them in flat file or in a database | 6 | +0 |

[Back to top](#awesome-opensource-email)

## SMTP Server

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Maddy](../r/foxcpp~maddy.md) | ✉️ Composable all-in-one mail server. | 6,152 | +3 |
| [James](../r/apache~james-project.md) | Emails at the heart of your business logic! | 1,058 | +2 |
| [Postal](../r/postalserver~postal.md) | 📮 A fully featured open source mail delivery platform for incoming & outgoing e-mail | 17,043 | +1 |
| [SMTPRelay](../r/decke~smtprelay.md) | Simple Golang SMTP relay/proxy server | 648 | +1 |
| [Chasquid](../r/albertito~chasquid.md) | SMTP (email) server with a focus on simplicity, security, and ease of operation [mirror] | 981 | +0 |
| [Cuttlefish](https://github.com/mlandauer/cuttlefish) | Transactional email server with a lovely web interface | 1,626 | +0 |
| [DragonFly](../r/corecode~dma.md) | The DragonFly Mail Agent, a small Mail Transport Agent (MTA), designed for home and office use. | 268 | +0 |
| [KumoMTA](../r/kumocorp~kumomta.md) | The first Open-Source  high-performance MTA developed from the ground-up for high-volume email sending environments. | 606 | +0 |
| [Zone-MTA](../r/zone-eu~zone-mta.md) | 📤 Modern outbound MTA cross platform and extendable server application | 677 | +0 |
| [MailWhale](https://github.com/muety/mailwhale) | 🐳 A bring-your-own-SMTP-server mail relay with REST API and web UI | 369 | -1 |

[Back to top](#awesome-opensource-email)

## SMTP Testing

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [MailPit](../r/axllent~mailpit.md) | An email and SMTP testing tool with API for developers | 11,287 | +55 |
| [MailCrab](../r/tweedegolf~mailcrab.md) | Email test server for development, written in Rust | 1,007 | +0 |
| [MailHog](https://github.com/mailhog/MailHog) | Web and API based SMTP testing | 16,225 | +0 |
| [MailKite Server](https://github.com/mailkite/server) | Self-hosted inbound email for apps and agents: Haraka MX + submission + IMAP around one small backend contract. Receive  | 9 | +0 |
| [Robin](https://github.com/mimecast/robin) | Debug and development tool for MTA architects! Robin is a highly configurable SMTP client for testing and debugging SMTP | 18 | +0 |

[Back to top](#awesome-opensource-email)

## SPAM Filtering

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Rspamd](../r/rspamd~rspamd.md) | Rapid spam filtering system. | 2,588 | +2 |
| [AgentJ](https://github.com/Probesys/agentj) | Libre antispam system with human authentication. | 34 | +0 |
| [Guardian](https://github.com/Mailuminati/Guardian) | Fast and privacy-preserving email threat detection with shared intelligence. | 19 | +0 |
| [Spammish](https://github.com/nickfrench-gtm/spammish) | Local-first, open-source Gmail filtering that moves unwanted email to the recoverable Abyss. Deterministic. No AI API. | 1 | +0 |
| [Spamscope](https://github.com/SpamScope/spamscope) | Fast Advanced Spam Analysis Tool | 314 | +0 |

[Back to top](#awesome-opensource-email)

## Security Check

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Mailgoose](../r/cert-polska~mailgoose.md) | A web application that allows the users to check whether their SPF, DMARC and DKIM configuration is set up correctly. | 214 | +2 |
| [Domain Security Scanner](../r/globalcyberalliance~domain-security-scanner.md) | Scan domains and receive advice based on their BIMI, DKIM, DMARC, and SPF records | 186 | +0 |
| [E-Mail Header Analyzer](../r/cyberdefenders~email-header-analyzer.md) | E-Mail Header Analyzer | 699 | +0 |
| [inboxproof-cli](https://github.com/jtc268/inboxproof-cli) | Free CLI email deliverability audit: MX, SPF, DKIM, DMARC, PTR, STARTTLS with a 0-100 spam-risk score. No account, no de | 0 | +0 |
| [mailsec-check](https://github.com/foxcpp/mailsec-check) | Another utility to analyze state of deployment of security-related email protocols. | 67 | +0 |
| [mxcheck](../r/steffenfritz~mxcheck.md) | mxcheck is an info and security scanner for e-mail servers. | 153 | +0 |
| [Postmaster of Puppets](https://github.com/randyesperben/postmaster-of-puppets) | Checks a domain’s MX, SPF, DKIM and DMARC records and says whether anyone can send email as it. | 2 | +0 |
| [smtp-dane-verify](https://github.com/sys4/smtp-dane-verify) | SMTP DANE verify is a service that let’s you monitor and detect typical DANE related problems for DANE-enabled inbound S | 23 | +0 |
| [Spamhaus-Intelligence-API-CLI](https://github.com/Mindbaz/Spamhaus-Intelligence-API-CLI) | CLI to query Spamhaus Intelligence API | 2 | +0 |
| [Trustymail](../r/cisagov~trustymail.md) | Scan domains and return data based on trustworthy email best practices | 225 | +0 |

[Back to top](#awesome-opensource-email)

## Templating

| Repo | Description | Stars | 7d |
|------|-------------|-------|----|
| [Maud](../r/lambda-fairy~maud.md) | Compile-time HTML templates for Rust | 2,676 | +6 |
| [Foundation for Emails 2](../r/foundation~foundation-emails.md) | Quickly create responsive HTML emails that work on any device and client. Even Outlook. | 7,786 | +0 |
| [Hermes](https://github.com/matcornic/hermes) | Golang package that generates clean, responsive HTML e-mails for sending transactional mail | 3,048 | +0 |
| [Inky](../r/foundation~inky.md) | An email framework that converts simple HTML into responsive email-ready HTML. | 713 | +0 |
| [Cerberus](../r/tedgoas~cerberus.md) | Simple, but solid patterns for responsive HTML email templates and newsletters. Even in Outlook and Gmail. | 5,142 | -3 |

[Back to top](#awesome-opensource-email)

---
*Updated: 2026-12-26 | [View live site ↗](https://patrickclery.com/awesomer/l/opensource-email/)*
