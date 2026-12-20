---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q402"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q402.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a C (calculator) badge next to the number."
---

## Problem

Stirling's Formula says that for large $n$ we can approximate $n! = 1 \cdot 2 \cdot 3 \cdots n$ by

$$n! \approx \sqrt{2\pi n}\left(\frac{n}{e}\right)^n$$

(a) Calculate $10!$ exactly and then approximately using the above formula.

(b) Approximate $60!$.

## Hint

Substitute $n = 10$ and $n = 60$ into the formula and compare with the exact factorials.

## Solution

(a) Exactly, $10! = 3628800$. With $n = 10$,
$$\sqrt{2\pi \cdot 10}\left(\frac{10}{e}\right)^{10} \approx 3598695.6 \approx 3.599 \times 10^6,$$
about $0.8\%$ below the exact value.

(b) With $n = 60$,
$$\sqrt{120\pi}\left(\frac{60}{e}\right)^{60} \approx 8.3094 \times 10^{81}.$$
For comparison, the exact value is $60! = 8.3210 \times 10^{81}$, so the approximation is about $0.14\%$ low.

$$\boxed{\text{(a) } 10! = 3628800 \approx 3598696 \qquad \text{(b) } 60! \approx 8.3094 \times 10^{81}}$$

