import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import { renderToStream } from "@react-pdf/renderer";
import QRCode from "qrcode";

// Modern print-friendly styles aligned with InvisiFeed's dark + gold brand palette
const styles = StyleSheet.create({
  page: {
    backgroundColor: "#FFFFFF",
    paddingTop: 28,
    paddingBottom: 90,
    paddingHorizontal: 32,
    fontSize: 10,
    color: "#0F172A",
  },
  headerCard: {
    backgroundColor: "#0A0A0A",
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 22,
    borderBottom: "3px solid #FACC15",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },
  brandColumn: {
    flexDirection: "column",
  },
  companyName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FACC15",
    letterSpacing: 0.5,
  },
  companyTagline: {
    fontSize: 10,
    color: "#D1D5DB",
    marginTop: 3,
  },
  headerBadge: {
    backgroundColor: "#1A1A1A",
    border: "1px solid #FACC15",
    borderRadius: 999,
    paddingVertical: 5,
    paddingHorizontal: 12,
  },
  headerBadgeText: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#FACC15",
    letterSpacing: 0.8,
  },
  detailsCard: {
    backgroundColor: "#F8FAFC",
    border: "1px solid #E2E8F0",
    borderRadius: 10,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 20,
  },
  detailsColLeft: {
    flex: 1,
    flexDirection: "column",
  },
  detailsColRight: {
    flex: 1,
    flexDirection: "column",
    alignItems: "flex-end",
  },
  sectionLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#64748B",
    letterSpacing: 0.8,
    marginBottom: 4,
  },
  primaryValue: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 4,
  },
  secondaryValue: {
    fontSize: 10,
    color: "#475569",
    marginTop: 2,
  },
  qrCard: {
    backgroundColor: "#FFFFFF",
    border: "1.5px solid #EAB308",
    borderRadius: 14,
    paddingVertical: 24,
    paddingHorizontal: 22,
    alignItems: "center",
    marginBottom: 18,
  },
  qrHeading: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
    marginBottom: 6,
  },
  qrSubheading: {
    fontSize: 10.5,
    color: "#475569",
    textAlign: "center",
    marginBottom: 16,
  },
  qrFrame: {
    backgroundColor: "#FFFFFF",
    border: "2px solid #0A0A0A",
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  qrCode: {
    width: 132,
    height: 132,
  },
  ctaPill: {
    backgroundColor: "#0A0A0A",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginTop: 2,
  },
  ctaLink: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#FACC15",
    textDecoration: "none",
  },
  thankYouText: {
    fontSize: 9.5,
    color: "#64748B",
    marginTop: 12,
    textAlign: "center",
  },
  couponCard: {
    backgroundColor: "#FEFCE8",
    border: "1.5px solid #FACC15",
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: "center",
    textAlign: "center",
  },
  couponHeader: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#B45309",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  couponBody: {
    fontSize: 10,
    color: "#374151",
    textAlign: "center",
    lineHeight: 1.45,
  },
  discFooter: {
    position: "absolute",
    bottom: 20,
    right: 32,
    left: 32,
  },
  disclaimer: {
    padding: 10,
    backgroundColor: "#F8FAFC",
    borderRadius: 6,
    border: "1px solid #E2E8F0",
  },
  disclaimerText: {
    fontSize: 7,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 1.45,
  },
  createdWith: {
    textAlign: "center",
    marginTop: 8,
    fontSize: 9.5,
    color: "#64748B",
  },
  createdWithSpan: {
    color: "#D97706",
    fontWeight: "bold",
  },
});

export async function generateQrPdf(
  invoiceNumber,
  username,
  modifiedCouponCode = null,
  business // Merged business object from session (includes account data)
) {
  try {
    // Generate QR code data URL
    const encodedUsername = encodeURIComponent(username);
    const encodedInvoiceNumber = encodeURIComponent(invoiceNumber);
    let qrData = `${process.env.NEXT_PUBLIC_APP_URL}/feedback/${encodedUsername}?invoiceNo=${encodedInvoiceNumber}`;
    if (modifiedCouponCode) {
      qrData += `&cpcd=${modifiedCouponCode.trim()}`;
    }
    const qrDataUrl = await QRCode.toDataURL(qrData, {
      width: 320,
      margin: 1,
      color: {
        dark: "#0A0A0A",
        light: "#FFFFFF",
      },
    });

    const currentDate = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    // Create PDF document
    const QrDocument = () => (
      <Document>
        <Page size="A4" style={styles.page}>
          {/* Brand Header */}
          <View style={styles.headerCard}>
            <View style={styles.brandColumn}>
              <Text style={styles.companyName}>InvisiFeed</Text>
              <Text style={styles.companyTagline}>Your Feedback Matters</Text>
            </View>
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>ANONYMOUS FEEDBACK</Text>
            </View>
          </View>

          {/* Business & Invoice Details Card */}
          <View style={styles.detailsCard}>
            <View style={styles.detailsColLeft}>
              <Text style={styles.sectionLabel}>FROM</Text>
              <Text style={styles.primaryValue}>
                {business?.businessName || "Business"}
              </Text>
              {business?.email && (
                <Text style={styles.secondaryValue}>{business.email}</Text>
              )}
              {business?.gstinDetails?.gstinHolderName && (
                <Text style={styles.secondaryValue}>
                  GSTIN Holder: {business.gstinDetails.gstinHolderName}
                </Text>
              )}
            </View>

            <View style={styles.detailsColRight}>
              <Text style={styles.sectionLabel}>INVOICE DETAILS</Text>
              <Text style={styles.primaryValue}>{invoiceNumber}</Text>
              <Text style={styles.secondaryValue}>Date: {currentDate}</Text>
            </View>
          </View>

          {/* Central QR Feedback Card */}
          <View style={styles.qrCard}>
            <Text style={styles.qrHeading}>
              Scan to Share Your Honest Feedback
            </Text>
            <Text style={styles.qrSubheading}>
              Your feedback stays 100% anonymous and helps us improve.
            </Text>

            <View style={styles.qrFrame}>
              <Image
                src={qrDataUrl}
                style={styles.qrCode}
                alt="QR Code for feedback form"
              />
            </View>

            <View style={styles.ctaPill}>
              <Link src={qrData} style={styles.ctaLink}>
                Open Feedback Form
              </Link>
            </View>

            <Text style={styles.thankYouText}>
              Thank you for choosing {business?.businessName || "us"}!
            </Text>
          </View>

          {/* Coupon Reward Card */}
          {modifiedCouponCode && (
            <View style={styles.couponCard}>
              <Text style={styles.couponHeader}>WIN EXCLUSIVE COUPONS!</Text>
              <Text style={styles.couponBody}>
                Complete the quick feedback form to claim amazing discounts and
                special offers. Your voice helps us serve you better!
              </Text>
            </View>
          )}

          {/* Disclaimer + Footer */}
          <View style={styles.discFooter}>
            <View style={styles.disclaimer}>
              <Text style={styles.disclaimerText}>
                Disclaimer: This tool is meant strictly for generating valid
                business invoices. Any misuse, such as fake invoicing or GST
                fraud, is punishable under the GST Act, 2017 and Bharatiya Nyaya
                Sanhita (BNS), 2023 (Sections 316 & 333). The user is solely
                responsible for the accuracy of GSTIN or any missing
                information; as per Rule 46 of the CGST Rules, furnishing
                correct invoice details is the supplier&apos;s responsibility.
                We are not liable for any incorrect, fake, or missing GSTIN
                entered by users.
              </Text>
            </View>

            <Text style={styles.createdWith}>
              Created with{" "}
              <Text style={styles.createdWithSpan}>InvisiFeed</Text>
            </Text>
          </View>
        </Page>
      </Document>
    );

    // Render to stream
    const stream = await renderToStream(<QrDocument />);

    // Convert stream to buffer
    const chunks = [];
    for await (const chunk of stream) {
      chunks.push(chunk);
    }
    return { pdf: Buffer.concat(chunks), feedbackUrl: qrData };
  } catch (error) {
    console.error("Error generating QR PDF:", error);
    throw error;
  }
}
