---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q409"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 56
question_label: "56"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q409.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a GC (graphing calculator) badge next to the number."
---

## Problem

Use a graphing calculator or a CAS to do Problems 55-60.

Evaluate.

(a) $\lim_{x \to 0} (1+x)^{1/x}$

(b) $\lim_{x \to 0} (1+x)^{-1/x}$

## Hint

Take the natural logarithm of the expression and use the standard limit $\lim_{x \to 0}\frac{\ln(1+x)}{x} = 1$.

## Solution

(a) Let $L = \lim_{x \to 0}(1+x)^{1/x}$. Then
$$\ln L = \lim_{x \to 0}\frac{\ln(1+x)}{x} = 1,$$
because this limit is the derivative of $\ln t$ at $t = 1$. Hence $L = e$.

(b) Since $(1+x)^{-1/x} = \frac{1}{(1+x)^{1/x}}$, the limit is the reciprocal of the limit in (a):
$$\lim_{x \to 0}(1+x)^{-1/x} = \frac{1}{e}.$$

$$\boxed{\text{(a) } e \qquad \text{(b) } \frac{1}{e}}$$

