# Support lab notes

Yahya Mohamed

## On my laptop

### 1. Wi-Fi and DNS

`netsh wlan show interfaces` showed 81% signal on 5 GHz. I checked the Wi-Fi adapter in `ipconfig` and it had both an IPv4 address and a default gateway.

I tried two lookups on the same connection:

- `nslookup example.com` returned IPv4 and IPv6 addresses. The page loaded in my browser too.
- `nslookup missing.invalid` came back with “Non-existent domain” (NXDOMAIN).

I picked the second name on purpose. If I'd only written down “DNS failed” I'd be missing the useful part here. The server answered, the name just didn't exist.

<details>
<summary>Network checks · 4 screenshots</summary>

![5 GHz Wi-Fi at 81% signal, with open authentication.](screenshots/wifi.png)

![Wi-Fi adapter configuration. Network values are hidden.](screenshots/ipconfig.png)

![IPv4 and IPv6 results for example.com.](screenshots/dns-success.png)

![The resolver returned a negative answer for missing.invalid.](screenshots/dns-negative.png)

</details>

### 2. Windows 11 Home

What stood out was seeing **Private** next to my active firewall profile after seeing **Open** and **Cipher: None** in the Wi-Fi details. Private tells me which firewall rules Windows is using. It doesn't tell me whether the wireless traffic is encrypted. I'd want to know who runs that network before treating it as trusted.

Rest of my checks:

- Firewall on for all three profiles. Device encryption on too.
- No threats reported in the last quick scan. Security definitions were current. Didn't write down the antivirus provider.
- Windows Update said I was up to date but still offered KB5143899.
- The yellow warning was a suggestion to set up OneDrive for file recovery.

<details>
<summary>Windows security checks · 4 screenshots</summary>

![Windows Security reported no current threats and suggested a recovery option.](screenshots/antivirus.png)

![All three firewall profiles were on. Private was active.](screenshots/firewall.png)

![Windows reported it was current and offered an additional update.](screenshots/updates.png)

![Device encryption was on.](screenshots/encryption.png)

</details>

### 3. Same file, two Google accounts

I made a Google Doc called *Studio Test Brief* and kept it restricted. Then I opened the same link in an Incognito window with my other account.

| What I changed as the owner | What I saw in the other window |
| --- | --- |
| Nothing yet | “You need access” |
| Added the second account as a Viewer | I could read the brief but couldn't edit it |
| Removed the account and tried again in a fresh session | Back to “You need access” |

I never had to change who could use the link. Just the one account.

<details>
<summary>Drive permissions · 2 screenshots</summary>

![General access was restricted to authorized accounts.](screenshots/restricted.png)

![The second account could not open the file before Viewer access was granted.](screenshots/denied.png)

</details>

## Practice tickets

These three are made up. I used a video team for the examples because a missing file 20 minutes before a review is a different problem than a new hire waiting on a laptop.

### 4. REQ-101 · Video editor starting Monday

**Waiting on the folder owner.** I'd still get the laptop ready.

- Reserve LAB-07 for the editor and record who gets it at handoff.
- Once the setup request is approved, enroll the laptop, install the licensed editing software and check updates, antivirus and encryption.
- On Monday, have the editor sign in, set up MFA and open the editing software. Check the network and any approved folders together.

The client folder stays off the list until the owner approves access. I'll follow up before Monday and let the manager know if that's still outstanding.

<details>
<summary>Simulation prompt · 1 screenshot</summary>

![REQ-101: Preparing a laptop while waiting for folder approval.](screenshots/onboarding.png)

</details>

### 5. INC-102 · The brief won't open

**Resolved.** One designer, one file, 20 minutes before a client review.

The owner had already given the designer's work account Viewer access. The link opened in their personal account. We switched profiles and the designer confirmed the brief opened. No sharing changes needed.

What I'd send:

> Can you try the link again in your work profile? Your personal account was open when we checked. Let me know if you're still getting that access message.

<details>
<summary>Simulation prompt · 1 screenshot</summary>

![INC-102: A designer opened the brief with a personal account.](screenshots/access.png)

</details>

### 6. INC-103 · Adobe Libraries on three Macs

**Escalated to application support.** Three editors can't open the same library. Local files open fine and they can browse the web. No confirmed cause yet.

I'd ask whether the library opens in a browser under the same work account. That gives the next tech something to go on before anyone starts reinstalling apps. I'd send over the exact error, when it started, the affected Macs and app versions, then ask the team to check library permissions and Adobe service status.

> Looks like all three of you are stuck on the same library. I've asked application support to take a look. Save your work for now. If you have an approved local copy, double-check it's the latest one before using it. I'll check back in 15 minutes either way.

I'd leave the ticket open until the editors can get back into the library.

<details>
<summary>Simulation prompt · 1 screenshot</summary>

![INC-103: Three editors could not load the same library.](screenshots/escalation.png)

</details>

## Notes from the vendor docs

I haven't run these checks in a company admin console. This is what I'd look at first.

### 7. Mac support and ticket handling

**Slow transfer.** Try a small file going to the same folder. Is it slow for everyone or just one Mac? Check space and write access at the destination. For suspected Wi-Fi problems, hold Option and click the Wi-Fi menu to open [Wireless Diagnostics][4]. Keep the report private.

**Adobe Libraries.** Check which account is signed in before touching the app. If the library loads on the web but the desktop panel stays blank, save any work and [relaunch Creative Cloud][5]. Record the version and error if it happens again.

**[Freshservice][6].** Put troubleshooting details in a private note. Tell the person who opened the ticket what's happening and when they'll hear back. If it's pending, write down who we're waiting on. Include the fix and how we checked it before closing.

<details>
<summary>Research worksheet · 1 screenshot</summary>

![Reference notes for macOS, Adobe and Freshservice. Not a live support console.](screenshots/runbook.png)

</details>

### 8. Is it the laptop or the account?

I'd ask if the same person can get in from another approved device. If they can, I'd start with the laptop. If the problem follows them, I'd look at the account and the app permissions. Either way it's a clue, not proof.

- **[Mosyle][7]:** For a missing Mac app, check when the device last contacted management. Is it enrolled, assigned the app and covered by a license? Ask the admin to check deployment errors, then have the user launch the app after the fix.
- **[Intune][8]:** Open Company Portal and run **Check access**. Find out which requirement the device missed before changing anything. Run the check again after the approved fix.
- **[Entra ID][9]:** Verify the user's identity. Collect the app name, time, error code and correlation ID privately so an authorized admin can find the sign-in attempt. Check whether authentication failed or an access policy blocked it. Retest without bypassing MFA.

<details>
<summary>Research worksheet · 1 screenshot</summary>

![Device and identity research, not a live admin session.](screenshots/identity.png)

</details>

### References for the hands-on checks

[Windows Wi-Fi][1] · [Windows Security][2] · [Google Drive sharing][3]

[1]: https://support.microsoft.com/en-us/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows
[2]: https://support.microsoft.com/en-us/windows/security/windows-security/stay-protected-with-the-windows-security-app
[3]: https://support.google.com/drive/answer/7166529
[4]: https://support.apple.com/guide/mac-help/mchlf4de377f/mac
[5]: https://helpx.adobe.com/creative-cloud/apps/troubleshoot/library-and-file-management-issues/error-access-library-panel.html
[6]: https://support.freshservice.com/support/solutions/articles/50000011843-manage-service-desk-tickets
[7]: https://business.mosyle.com/
[8]: https://learn.microsoft.com/en-us/intune/intune-service/user-help/check-device-access-windows-cpapp
[9]: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-troubleshoot-sign-in-errors
