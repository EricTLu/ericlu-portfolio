import { Container } from '../components/layout/Container'
import { portfolio } from '../content/portfolio'
const content = {
 privacy: { title: 'Privacy', paragraphs: [
  ['What this site collects', 'This personal portfolio has no visitor accounts, advertising, analytics SDKs, contact forms, or database. Fonts and project screenshots are served with the site. Decorative canvas interactions are processed in your browser and are not sent to Eric.'],
  ['Browser storage', 'The site saves your theme choice in localStorage under ericlu-theme. React Router may keep scroll positions in sessionStorage. These stay in your browser; you can clear them through your browser’s site-data controls. Projects on the same erictlu.github.io origin share browser storage, even when their URL paths differ. Do not store confidential information there.'],
  ['Hosting and external links', 'GitHub Pages delivers the site and may process IP addresses and request information under GitHub’s privacy statement. Following project, GitHub, or LinkedIn links takes you to independently operated services. No cookie consent banner is used because this application does not set tracking cookies.'],
  ['Email and requests', 'If you email Eric, your email provider and Eric’s email provider process your message and address. Please send only information needed for the conversation. You can request access to or deletion of correspondence using the address below; handling depends on applicable requirements and legitimate retention needs. Hosting logs are controlled by GitHub, not this portfolio.'],
 ] },
 accessibility: { title: 'Accessibility', paragraphs: [
  ['Engineering target', 'This portfolio aims to meet WCAG 2.2 Level AA. That is a development target, not a certification or guarantee. Keyboard navigation, visible focus, image descriptions, reduced-motion support, and a pause control for decorative animation are provided.'],
  ['Using the site', 'Use the skip link to reach the main content. Project selectors support arrow keys and Home/End. Escape closes navigation and theme disclosures. Canvas artwork is decorative; your name, introduction, and project links also exist as HTML. Your browser’s reduced-motion preference simplifies motion.'],
  ['Report a barrier', 'Email Eric with the page address, the problem, and the browser or assistive technology you used. You may also request the information in a different accessible format. Automated testing cannot detect every barrier; screen-reader and cross-browser evaluation remain ongoing.'],
 ] },
 terms: { title: 'Site information & use', paragraphs: [
  ['Personal portfolio', 'This site presents Eric Lu’s work and project documentation. It does not provide paid services, user accounts, or transactions. Archived projects are shown for reference; screenshots may represent earlier versions.'],
  ['Credits and rights', 'Third-party artwork, screenshots, names, trademarks, and open-source components retain their respective owners’ rights. Project references and university affiliations do not imply sponsorship or endorsement. Permission to reuse source code is determined by its repository license; displaying a screenshot does not grant rights to its contents.'],
  ['Accuracy and concerns', 'Information may change. Contact Eric to report inaccurate content, accessibility barriers, privacy concerns, or a rights issue. No warranty or legal-compliance certification is represented.'],
 ] },
}
export function Policies({ kind }: { kind: keyof typeof content }) {
 const page = content[kind]
 return <Container className="policy-page"><h1 tabIndex={-1}>{page.title}</h1>{page.paragraphs.map(([title, body]) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}<p><a href={`mailto:${portfolio.email}`}>{portfolio.email}</a></p><p><a href={`${import.meta.env.BASE_URL}third-party-notices.txt`}>Open-source notices</a></p>{kind === 'privacy' && <p><a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a></p>}</Container>
}
