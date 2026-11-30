import { Points, ProductArticle } from "@/components/product/Article";

export default function MailPage() {
  return (
    <ProductArticle
      name="Mail"
      title="Transactional Email with a Visual Template Editor | Pawabase"
      description="Transactional email with a visual template editor, sign-in emails, sends from flows, a delivery log and retries over your own SMTP."
      heading="Email that belongs to your app"
      lead={<p>Sign-in codes, links, password resets and invitations go out from the first day, in your brand. Design every other email your app sends, send it from a flow, and see what happened to each message.</p>}
      docs="/mail/overview"
      related={["Flows", "Authentication", "Observability"]}
      sections={[
        {
          title: "The emails you'd otherwise write first",
          body: (
            <p>Every app with accounts needs the same emails before anything else: confirm your address, here's your code, reset your password, you've been invited. Pawabase Authentication sends them for you, nine in all, each with default wording you can change and a design you can replace with your own template.</p>
          ),
        },
        {
          title: "Templates you can design or write",
          body: (
            <>
              <p>Build a template from blocks in Studio's visual editor, with columns, buttons and conditions and a live preview, or write it in HTML. Your brand kit (logo, colours, fonts and footer) is applied to every template, so emails look like they came from the same place.</p>
              <p>Templates take data such as a name, a total or a link. Values, conditions and loops work inside the subject, the text and the HTML.</p>
            </>
          ),
        },
        {
          title: "Send from a flow",
          body: (
            <p>Sending is one step in any flow: the template's name, the recipient and the data. A receipt when an order is paid, a reminder the day before an appointment, a weekly summary on a schedule. Nothing in your app has to know how mail is sent.</p>
          ),
        },
        {
          title: "See what happened to every message",
          body: (
            <p>Every message is logged with its status. If one fails, read why, and send it again in a click. Set an alarm on failed mail and the people you name hear about it.</p>
          ),
        },
        {
          title: "Your sender, or ours to start",
          body: (
            <Points
              items={[
                ["Your own provider", "connect any SMTP service, and mail goes out from your domain."],
                ["Pawabase mail", "a sender that works with no setup while you're getting started, within your plan's allowance."],
                ["Deliverability", "the docs walk through the DNS records that keep your mail out of spam folders."],
              ]}
            />
          ),
        },
      ]}
      questions={[
        ["Do I have to set up mail before people can sign in?", "No. Pawabase's sender works from the first day. Connect your own SMTP provider when you're ready."],
        ["Can I change the sign-in emails?", "Yes. Reword them, or replace their design with a template of your own."],
        ["What if an email fails to send?", "It's in the delivery log with the reason. Fix the cause and send it again."],
      ]}
    />
  );
}
