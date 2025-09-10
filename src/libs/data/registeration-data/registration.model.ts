export interface PersonalInfo {
  firstName: string;
  lastName: string;
  nationalId: string;
}

export interface DocumentInfo {
  documentImageUrl: string;
}

export interface ContactInfo {
  province: string;
  city: string;
  address: string;
}

export interface ApplicantPayload extends PersonalInfo, DocumentInfo, ContactInfo {}
