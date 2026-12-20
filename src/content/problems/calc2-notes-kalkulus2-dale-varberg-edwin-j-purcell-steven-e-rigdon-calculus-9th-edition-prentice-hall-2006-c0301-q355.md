---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q355"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q355.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a C (calculator) badge next to the number."
---

## Problem

Calculate the following and explain why your answers are not surprising.

(a) $e^{\ln 2}$

(b) $e^{(\ln 64)/2}$

## Hint

Use the fact that $e^x$ and $\ln x$ are inverse functions, together with the power rule for logarithms.

## Solution

(a) By the inverse relationship, $e^{\ln 2} = 2$.

(b) First simplify the exponent: $\frac{\ln 64}{2} = \ln\left(64^{1/2}\right) = \ln 8$. Hence $e^{(\ln 64)/2} = e^{\ln 8} = 8$.

The answers are not surprising because $y = e^x$ and $y = \ln x$ are inverse functions, so $e^{\ln a} = a$ for every $a > 0$.

$$\boxed{\text{(a) } 2 \quad \text{(b) } 8}$$

