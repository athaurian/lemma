---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q408"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 55
question_label: "55"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q408.py"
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

(a) $\int_{-3}^{3} \exp(-1/x^2)\,dx$

(b) $\int_0^{8\pi} e^{-0.1x}\sin x\,dx$

## Hint

For (a) let a CAS handle the numerical quadrature. For (b) find an antiderivative of $e^{ax}\sin x$.

## Solution

(a) The integrand is even, and since $e^{-1/x^2} \to 0$ as $x \to 0$ it has a continuous extension with value $0$ at the origin. A CAS gives
$$\int_{-3}^{3} \exp(-1/x^2)\,dx \approx 3.109682.$$

(b) For $a = -0.1$, an antiderivative of $e^{ax}\sin x$ is
$$\frac{e^{ax}(a\sin x - \cos x)}{a^2+1}.$$
Hence
$$\int_0^{8\pi} e^{-0.1x}\sin x\,dx = \left[\frac{e^{-0.1x}(-0.1\sin x - \cos x)}{1.01}\right]_0^{8\pi} = \frac{-e^{-0.8\pi} + 1}{1.01} = \frac{1 - e^{-0.8\pi}}{1.01} \approx 0.909898.$$

$$\boxed{\text{(a) } \approx 3.109682 \qquad \text{(b) } \frac{1-e^{-0.8\pi}}{1.01} \approx 0.909898}$$

