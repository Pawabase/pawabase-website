import { Points, ProductArticle } from "@/components/product/Article";

export default function AuthenticationPage() {
  return (
    <ProductArticle
      name="Authentication"
      title="Authentication: Passkeys, SSO, MFA and Organizations | Pawabase"
      description="Sign-in for your app or API: email, codes, links, passkeys, social and company login, two-step verification, organizations, roles and sessions, tied to your data and rules."
      heading="Know who's asking, without building sign-in"
      lead={<p>Pawabase signs people in, keeps them signed in, and tells every table, file and flow who they are. Turn on the ways people expect and protect their accounts from Studio, without writing the security code yourself.</p>}
      docs="/auth/overview"
      related={["Access policies", "Mail", "API security"]}
      sections={[
        {
          title: "Every way in, one account at the end",
          body: (
            <>
              <Points
                items={[
                  ["Email and password", "with a password policy you choose, including a check against known breached passwords."],
                  ["Six-digit email codes", "which work where links don't: in-app browsers, another device, inboxes whose scanners open links first."],
                  ["Sign-in links", "one click from the email."],
                  ["Passkeys", "a fingerprint, face or device PIN, which counts as two steps on its own."],
                  ["Social accounts", "Google, GitHub, Apple, Microsoft, GitLab, Discord, Facebook, LinkedIn, Slack and Twitch."],
                  ["Company login", "Okta, Microsoft Entra ID, Google Workspace or any SAML or OpenID Connect provider."],
                  ["Guests", "a real id and session before sign-up, upgraded later without losing anything."],
                ]}
              />
              <p>Each method is an identity linked to one user, so a person can sign in with a password today and Google tomorrow and land in the same account. Use the hosted sign-in pages or build your own screens with the client library.</p>
            </>
          ),
        },
        {
          title: "Sessions you don't have to manage",
          body: (
            <p>Signing in creates a session made of a short-lived access token, sent with every request, and a refresh token that buys a new pair before the old one runs out. By default access tokens last 15 minutes and a session ends after 30 days without use. The client stores and renews both quietly, sharing one refresh across tabs. Each refresh token works once: if an old one is ever used again, Pawabase assumes it was copied, ends the whole session and tells you with an auth webhook.</p>
          ),
        },
        {
          title: "Your rules know who's calling",
          body: (
            <p>The access token carries the caller's id, roles, permissions, active organization and role in it, and whether they completed a second step. Every access rule can read these facts, on a table, a bucket, a channel, a flow or a route. That is how “the owner may read this” and “only staff, after a second step, may refund” are enforced in the same place as your data, not in each screen.</p>
          ),
        },
        {
          title: "Built for apps that sell to companies",
          body: (
            <>
              <p>People belong to organizations with roles and permissions you define, teams inside them, and email domains they've proved they own. Invite people by email, or let anyone with a confirmed address at a verified domain join without an invitation.</p>
              <p>An organization can connect its own identity provider. People signing in with an address at its domains are sent to their company's login, join the organization on first sign-in with a default role or one mapped from their company groups, and the company can require that everyone uses it.</p>
            </>
          ),
        },
        {
          title: "Protection, in the order a sign-in meets it",
          body: (
            <Points
              items={[
                ["Before an account exists", "bot protection (Pawabase's own check, Turnstile, hCaptcha or reCAPTCHA), sign-up switched off or limited to some email domains, and your own sign-up questions."],
                ["At the door", "account lockout after repeated failures, limits per address on sign-in, and an email when someone signs in from a new device."],
                ["After the first step", "two-step verification with authenticator apps, emailed codes or backup codes, optional or required; a cap on sessions per person; and a log of every sign-in and failure with its reason."],
              ]}
            />
          ),
        },
        {
          title: "Not every caller is a person",
          body: (
            <p>Give a service or an AI agent a machine identity with its own roles and scoped keys, so the audit log says a machine did it. Let your users create personal API keys for their own scripts, held to scopes and an expiry. Give another service a short-lived signed token with only the facts it needs. And send sign-ups, sign-ins and security events to your own URL or a flow.</p>
          ),
        },
        {
          title: "The people, in Studio",
          body: (
            <p>Find, create, edit, disable, unlock and delete users from Studio or from your server. Users belong to an environment, so test accounts in development never mix with real ones in production. Export everything you hold about a person when they ask, erase them with a record that proves you did, and import users from another system with their password hashes, roles and second factors.</p>
          ),
        },
      ]}
      questions={[
        ["Do I have to build sign-in screens?", "No. Use the hosted sign-in pages, or build your own with a few client calls such as signInWithPassword and passkeys.signIn."],
        ["Can business customers use their own login?", "Yes. Each organization can connect a SAML or OpenID Connect provider and require it for everyone at its domains."],
        ["What happens if a token is stolen?", "Refresh tokens work once. If a copied one is used, the whole session ends and you're told."],
      ]}
    />
  );
}
