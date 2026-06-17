export const buildBookFlightPayload = ({
  formData,
  contracts,
  fare,
  sellResponse,
  flight,
}) => {
  const apiToken   = sellResponse?.APIToken   || flight?.APIToken   || "";
  const agencyKey  = sellResponse?.AgencyKey  || flight?.AgencyKey  || "02AD68F3-9AE6-4148-85B1-E61D1F03991F";
  const bookingKey = sellResponse?.BookingKey || flight?.BookingKey || "";

  const contractId = contracts
    .map((c) => c.ContractId)
    .filter(Boolean)
    .join("^");

  const allPexFares = contracts.flatMap((c) => c.PexFareDetails || []);

  // ✅ PaxType wise fares nikalo — 1=Adult, 2=Child, 3=Infant
  const getPaxFare = (paxType, fallbackCount = 1) => {
    const fares  = allPexFares.filter((p) => p.PaxType === paxType);
    const totPax = fares[0]?.TotPax || fallbackCount;
    return {
      BaseFare:  fares.length ? fares.reduce((s, f) => s + Number(f.BaseFare || 0), 0) / totPax : Number(fare?.BaseFare || 0),
      TaxFare:   fares.length ? fares.reduce((s, f) => s + Number(f.TaxFare  || 0), 0) / totPax : Number(fare?.TaxFare || fare?.Tax || 0),
      YQTax:     fares.length ? fares.reduce((s, f) => s + Number(f.YQTax    || 0), 0) / totPax : 0,
      TotPax:    totPax,
      PaxType:   paxType,
    };
  };

  const netPrice = contracts.reduce((sum, c) => {
    const f = c.AirlineFare || {};
    return sum + Number(f.GrossFare || (Number(f.BaseFare || 0) + Number(f.TaxFare || f.Tax || 0)));
  }, 0);

  // ✅ Generic passenger builder — adult/child/infant sab same structure
  const buildPax = (pax, index, paxType, isLead = false) => {
    const paxFare = getPaxFare(paxType);
    return {
      PaxId:          null,
      Title:          pax.title?.trim()     || "",
      FirstName:      pax.firstName?.trim() || "",
      LastName:       pax.lastName?.trim()  || "",
      PaxType:        paxType,
      Gender:         null,
      DateOfBirth:    pax.dob && pax.dob !== "null" ? pax.dob : null,
      PassportNo:     pax.passportNo?.trim()  || null,
      PassportIssue:  pax.passportIssue       || null,
      PassportExpiry: pax.passportExpiry      || null,
      ContryCode:     pax.countryCode         || null,
      ContactNo:      formData.contactNumber?.trim() || "",
      Email:          formData.email?.trim()         || "",
      PaxFare: {
        BaseFare:     paxFare.BaseFare,
        TaxFare:      paxFare.TaxFare,
        YQTax:        paxFare.YQTax,
        PaxType:      paxType,
        TotPax:       paxFare.TotPax,
        PriceBaggage: 0,
        PriceMeal:    0,
        PriceSeat:    0,
      },
      APIGST:       null,
      IsLeadPax:    isLead,
      MealCode:     null,
      BaggageCode:  null,
      SeatCode:     null,
      FrequentFlNo: null,
      TicketNumber: null,
    };
  };

  // ✅ Teeno types build karo — same structure, sirf PaxType alag
  const passengers = [
    ...formData.adults.map((pax, i)   => buildPax(pax, i, 1, i === 0)),
    ...(formData.children || []).map((pax, i) => buildPax(pax, i, 2)),
    ...(formData.infants  || []).map((pax, i) => buildPax(pax, i, 3)),
  ];

  const apiGST = formData.gst?.gstin
    ? {
        GSTNNumber:        formData.gst.gstin,
        GSTCompanyName:    formData.gst.companyName,
        GSTCompanyContact: formData.gst.mobile,
        GSTCompanyEmailId: formData.gst.email,
        GSTCompanyAddress: formData.gst.address,
      }
    : null;

  const bookingId = sellResponse?.BookingId
    || String(Math.floor(Math.random() * (999999 - 200 + 1)) + 200);

  return {
    AirlinePnr:      null,
    APIToken:        apiToken,
    AgencyKey:       agencyKey,
    BookingKey:      bookingKey,
    ContractId:      contractId,
    Flightpassenger: passengers,
    BookingId:       bookingId,
    AccountNo:       "11",
    TxnId:           null,
    PaxFare:         null,
    APIGST:          apiGST,
    PaymentStatus:   null,
    UserKey:         "",
    IsB2B:           false,
    IsHoldRequest:   false,
    IsTC:            true,
    NetPrice:        netPrice,
  };
};