<script>
  import Meta from '@app/marketing/Meta.svelte';
</script>

<Meta description="How WeForge handles public data, logging, legal rights, content notices, and service terms for its Radicle seed, Explorer, and Gazette." title="Terms and Privacy · WeForge"/>

# Terms and Privacy

*Last updated: September 29, 2026*

These Terms govern the services operated by WeForge: the Radicle seed at `seed.weforge.build`, the Explorer at `weforge.build`, and Gazette at `gazette.weforge.build`.

---

## 1. Public Data and the Radicle Protocol

Everything published to the WeForge seed is public. This may include repositories and their history, issues, patches, reviews, comments, authorship information, and the Radicle identity, including public key and alias, that signed them. The seed makes this data publicly available through the Explorer, its HTTP API, Git endpoints, and the Radicle network.

Radicle is a peer-to-peer protocol. Repository data may be replicated by independent nodes operated by other people. Once signed data has reached other nodes, WeForge cannot recall, alter, or delete those third-party copies. Removing a repository or identity from the WeForge seed stops our seed from serving it, but does not remove copies held elsewhere on the network.

Gazette stories and other published Gazette material are public.

---

## 2. Personal Data and Processing

WeForge processes a limited amount of personal data to operate, secure, and administer its services.

### Public Radicle Data

Public Radicle data may contain personal data, including aliases, public keys associated with individuals, authorship information, comments, issues, patches, and commit metadata.

Where data-protection law applies, WeForge processes this data for the purpose of operating a public Radicle seed and Explorer and making intentionally public Radicle repositories available and discoverable. We rely on our legitimate interests in operating these services and maintaining the availability and integrity of public software-development data.

This information may reach WeForge directly from a participant or through other Radicle peers and repositories. Because the information is public, it may be accessed by anyone and replicated by independent Radicle nodes worldwide.

We retain public Radicle data while WeForge continues to seed or otherwise serve the relevant repository or information. Stopping WeForge from serving it does not remove copies maintained by independent nodes.

### Operational Logs

WeForge maintains limited operational logs:

- **Seed HTTP API:** request logs may contain client IP address, request method and path, response status and size, duration, and related technical information. Browsing the Explorer generates API requests and therefore may generate these logs.
- **Radicle node:** logs may contain Radicle node IDs and IP addresses of connecting peers.
- **Web frontend (`weforge.build` and `gazette.weforge.build`):** the web server does not keep HTTP access logs.

Where data-protection law applies, this processing is based on our legitimate interests in securing the infrastructure, investigating abuse, diagnosing faults, and maintaining reliable services.

System logs are kept in a rolling journal capped at 1 GB. Retention therefore varies with system activity: older entries are automatically overwritten as new entries fill the journal.

Logs are used internally by WeForge. Hosting and infrastructure providers may process this information where necessary to provide the underlying infrastructure, and information may be disclosed where required by law.

### Communications and Legal Notices

If you contact WeForge, submit an illegal-content or copyright notice, exercise a data-protection right, or otherwise correspond with us, we may process your contact information and the contents of that correspondence.

We use this information to respond to you, administer the services, investigate reported problems, comply with legal obligations, and establish, exercise, or defend legal claims. Depending on the circumstances, the legal basis may be our legitimate interests or compliance with a legal obligation.

Information contained in notices or counter-notices may be shared with affected parties where necessary or required by the applicable notice-and-redress procedure.

We retain such correspondence for as long as reasonably necessary to resolve and document the matter, comply with applicable legal requirements, and protect legal rights.

---

## 3. Cookies and Local Storage

WeForge sets no cookies and runs no third-party tracking scripts or analytics.

The Explorer saves user-interface preferences, such as theme and selected seed node, in your browser's local storage. This information does not leave your device.

---

## 4. Data Protection Rights

Where the GDPR, UK GDPR, or similar data-protection law applies to our processing of your personal data, you may have rights including:

- access to personal data we process about you;
- rectification of inaccurate personal data;
- erasure or restriction of processing where the applicable legal requirements are met;
- objection to processing based on legitimate interests;
- data portability where the legal conditions for portability apply; and
- the right to lodge a complaint with an applicable data-protection supervisory authority.

To exercise a data-protection right, contact **privacy@weforge.build**.

These rights are subject to the conditions and limitations provided by applicable law. In particular, where public Radicle data has been replicated to independent nodes, action taken on WeForge infrastructure cannot erase or alter copies controlled by those nodes.

---

## 5. Acceptable Use and Content Moderation

### Acceptable Use

Do not use WeForge services to engage in unlawful activity, compromise systems or accounts without authorization, harvest credentials, distribute malicious payloads for harmful purposes, or interfere with the availability or security of the services.

### How We Moderate

WeForge does not routinely pre-screen repositories or other material before it is served.

Reports are reviewed individually. WeForge does not currently use automated systems to make final decisions that content is illegal or violates these Terms.

WeForge may stop seeding a repository, restrict access through services it controls, or block a Radicle identity or other source from those services when reasonably necessary to address unlawful material, infringement, abuse, threats to infrastructure, or violations of these Terms.

When applying these restrictions, WeForge will seek to act in a targeted, objective, and proportionate manner, taking account of the circumstances and the rights and legitimate interests of affected parties.

### Illegal Content Notices

If you believe specific information available through a WeForge service is illegal, send an electronic notice to **abuse@weforge.build** with the subject **Illegal Content Notice**.

Please include:

1. A sufficiently substantiated explanation of why you believe the information is illegal, including the relevant legal basis where known.
2. The exact electronic location of the information, such as a URL, repository ID, commit hash, or other information sufficient for us to locate it.
3. Your name and email address, except where applicable law permits a notice without identifying information.
4. A statement confirming your good-faith belief that the information and allegations in the notice are accurate and complete.

Where you provide electronic contact information, WeForge will acknowledge receipt without undue delay.

WeForge will consider notices in a timely, diligent, objective, and non-arbitrary manner and will inform the notifier of its decision and available means of redress where required by applicable law.

### Reasons for Moderation Decisions

Where WeForge restricts information because it considers the information illegal or incompatible with these Terms, and relevant electronic contact information for the affected party is known, WeForge will provide a clear explanation where required by applicable law.

The explanation may include the restriction imposed and its scope or duration, the facts and circumstances underlying the decision, whether automated means were used, the applicable legal or contractual ground, and available means of redress.

An affected person may ask WeForge to reconsider a moderation decision by contacting **abuse@weforge.build**.

---

## 6. Copyright and DMCA

WeForge respects copyright and has adopted a policy intended to comply with the notice-and-takedown provisions of the U.S. Digital Millennium Copyright Act, 17 U.S.C. § 512.

### Designated DMCA Agent

**Robert Grossman**  
10105 E Via Linda  
Ste 103 PMB 592  
Scottsdale, AZ 85258  
United States

**Telephone:** +1 (480) 916-1286  
**Email:** copyright@weforge.build

### Copyright Takedown Notices

If you believe material available through WeForge infringes a copyright that you own or are authorized to enforce, send a written notice to the designated DMCA agent containing substantially the following:

1. Your physical or electronic signature.
2. Identification of the copyrighted work claimed to have been infringed, or a representative list if multiple works are involved.
3. Identification of the material claimed to be infringing and information reasonably sufficient for WeForge to locate it, such as a URL, repository ID, path, or commit hash.
4. Information reasonably sufficient for WeForge to contact you, including your address, telephone number, and email address if available.
5. A statement that you have a good-faith belief that the complained-of use is not authorized by the copyright owner, its agent, or the law.
6. A statement that the information in the notice is accurate and, under penalty of perjury, that you are authorized to act on behalf of the owner of the exclusive right allegedly infringed.

Upon receiving a notice that substantially complies with these requirements, WeForge will act expeditiously to remove or disable access to the material where required to maintain the protections of 17 U.S.C. § 512 and will take reasonable steps to notify the person responsible for the affected material.

### Counter-Notices

If material you provided has been removed or disabled because of a DMCA notice and you believe this resulted from mistake or misidentification, you may send a counter-notice to the designated DMCA agent containing substantially the following:

1. Your physical or electronic signature.
2. Identification of the material removed or disabled and the location at which it appeared before removal or disabling.
3. A statement under penalty of perjury that you have a good-faith belief the material was removed or disabled as a result of mistake or misidentification.
4. Your name, address, and telephone number, together with the legally required consent to the jurisdiction of the applicable United States federal district court and agreement to accept service of process from the person who submitted the original notice or that person's agent.

WeForge will forward a valid counter-notice to the original claimant. Unless the claimant informs WeForge that it has filed a court action seeking to restrain the alleged infringement, WeForge will restore or re-enable the affected material where applicable no sooner than 10 and no later than 14 business days after receiving a valid counter-notice.

### Repeat Infringers

WeForge maintains a policy for repeat copyright infringers. In appropriate circumstances, WeForge will terminate or block a repeat infringer's access to services under its control. Depending on the service, this may include ceasing to seed associated repositories or blocking Radicle identities from WeForge-controlled services.

WeForge accommodates and does not interfere with standard technical measures used by copyright owners to identify or protect copyrighted works to the extent required by 17 U.S.C. § 512.

---

## 7. No Warranty

The services are provided "as is" and "as available", without warranties of any kind, express or implied, except where applicable law provides otherwise.

Services may change, experience downtime, or be discontinued.

WeForge is not a backup service. You are responsible for maintaining your own copies of repositories and other data.

---

## 8. Operator and Contact

**Operator and Data Controller:**  
Robert Grossman  
10105 E Via Linda  
Ste 103 PMB 592  
Scottsdale, AZ 85258  
United States

**General Contact:** contact@weforge.build

**Data Protection Contact:** privacy@weforge.build

**DSA electronic point of contact for authorities:** contact@weforge.build  
For communications from Member State authorities, the European Commission, and the European Board for Digital Services.

**DSA electronic point of contact for users:** contact@weforge.build

**Communication language:** English

**DMCA Designated Agent:** See Section 6 above.
