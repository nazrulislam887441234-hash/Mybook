function isVerified() {
  return request.auth != null && request.auth.token.email_verified == true;
}
