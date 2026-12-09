console.log(saw)

// Static-analysis fixture only; do not call this with untrusted input.
function scannerTestFixture(untrustedInput) {
  const apiKey = "TEST_ONLY_DUMMY_KEY_1234567890";
  const element = document.createElement("div");
  element.innerHTML = untrustedInput;
  eval(untrustedInput);
  return { apiKey, element };
}