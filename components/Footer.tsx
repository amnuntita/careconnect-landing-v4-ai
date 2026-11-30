import Image from "next/image";
import Link from "next/link";

import {
  ADDRESS_TEXT,
  CLINIC_NAME,
  COMPANY_REGISTRATION_NUMBER,
  EMAIL,
  FACEBOOK_URL,
  FACILITY_REGISTRATION_NUMBER,
  LEGAL_NAME,
  LINE_ID,
  LINE_URL,
  PROVINCES_SERVED,
} from "@/lib/site";
import { EN_ADDRESS } from "@/lib/i18n/en/places";
import { EN_FOOTER, EN_SERVICE_MENU } from "@/lib/i18n/en/ui";
import type { Locale } from "@/lib/i18n/paths";
import { getServiceLinks } from "@/lib/service-links";

export async function Footer({ locale = "th" }: { locale?: Locale } = {}) {
  // Same service links as the Navbar; unpublished blog posts are left out.
  const live = (await getServiceLinks()).filter((l) => l.live);
  const services =
    locale === "en"
      ? live.map((s) => {
          const en = EN_SERVICE_MENU[s.href];
          return { href: en?.href ?? s.href, label: en?.label ?? s.label };
        })
      : live;
  const en = locale === "en";
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="top">
          <div>
            <Link href={en ? "/en" : "/"} className="logo" aria-label="CareConnect">
              <Image
                src="/images/CareConnect Logo.png"
                alt="CareConnect"
                width={2000}
                height={2000}
                className="brand-logo brand-logo--footer"
              />
            </Link>
            <p className="blurb">
              {en
                ? EN_FOOTER.blurb
                : `บริการกายภาพบำบัดและกิจกรรมบำบัดที่บ้าน ครอบคลุม ${PROVINCES_SERVED.length} จังหวัดทั่วประเทศ ดูแลโดยนักกายภาพบำบัดวิชาชีพ ภายใต้การกำกับของแพทย์เวชศาสตร์ฟื้นฟู`}
            </p>
          </div>

          <div>
            <h3 className="col-h">{en ? EN_FOOTER.contact : "ติดต่อ"}</h3>
            <ul>
              <li>
                <a href="tel:02-114-7168">{en ? EN_FOOTER.call : "โทร: 02-114-7168"}</a>
              </li>
              <li>
                <a href={LINE_URL}>
                  {en ? (
                    EN_FOOTER.line(LINE_ID)
                  ) : (
                    <>
                      LINE ID: {LINE_ID} (<u>คลิกเพื่อแอดไลน์</u>)
                    </>
                  )}
                </a>
              </li>
              {FACEBOOK_URL ? (
                <li>
                  <a href={FACEBOOK_URL}>
                    {en ? EN_FOOTER.facebook : "Facebook: CareConnect กายภาพบำบัดที่บ้าน"}
                  </a>
                </li>
              ) : null}
              <li>
                <a href={`mailto:${EMAIL}`}>{en ? EN_FOOTER.email(EMAIL) : `อีเมล: ${EMAIL}`}</a>
              </li>
              <li>
                {LEGAL_NAME}
                <br />
                {en ? EN_ADDRESS : ADDRESS_TEXT}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="col-h">{en ? EN_FOOTER.services : "บริการ"}</h3>
            <ul>
              {services.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="col-h">{en ? EN_FOOTER.info : "ข้อมูล"}</h3>
            <ul>
              <li>
                <Link href={en ? "/en/pricing" : "/pricing"}>
                  {en ? EN_FOOTER.pricing : "แพ็กเกจและราคา"}
                </Link>
              </li>
              <li>
                <Link href={en ? "/en/about#team" : "/about#team"}>
                  {en ? EN_FOOTER.team : "ทีมของเรา"}
                </Link>
              </li>
              <li>
                <Link href="/terms">{en ? EN_FOOTER.terms : "เงื่อนไขการใช้บริการ"}</Link>
              </li>
              <li>
                <Link href="/privacy">{en ? EN_FOOTER.privacy : "นโยบายความเป็นส่วนตัว"}</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="bottom">
          <p>
            © {new Date().getFullYear()} {LEGAL_NAME}
            {en ? ` — ${EN_FOOTER.rights}` : " — สงวนสิทธิ์ทุกประการ"}
          </p>
          <p>
            {en ? EN_FOOTER.companyNo : "เลขทะเบียนนิติบุคคล:"} {COMPANY_REGISTRATION_NUMBER}
          </p>
          <p>
            {en
              ? EN_FOOTER.licence(CLINIC_NAME, FACILITY_REGISTRATION_NUMBER)
              : `สถานพยาบาลขึ้นทะเบียนกับกระทรวงสาธารณสุข ภายใต้${CLINIC_NAME} ใบอนุญาตประกอบกิจการสถานพยาบาลเลขที่ ${FACILITY_REGISTRATION_NUMBER}`}
          </p>
        </div>
      </div>
    </footer>
  );
}
