---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q172"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q172.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a CAS (computer algebra system) badge next to the number."
---

## Problem

The expected value of a function $g(X)$ of a continuous random variable $X$ having PDF $f(x)$ is defined to be $E[g(X)] = \int_A^B g(x)f(x)\,dx$. If the PDF of $X$ is $f(x) = \frac{15}{512}x^2(4 - x)^2$, $0 \le x \le 4$, find $E(X)$ and $E(X^2)$.

## Hint

Use $g(x) = x$ and $g(x) = x^2$ in the definition. The density is symmetric about 2, so $E(X) = 2$ without integrating.

## Solution

The density satisfies $f(4 - x) = f(x)$, so it is symmetric about 2 and
$$E(X) = \int_0^4 x f(x)\,dx = 2.$$

For the second moment, expand $(4 - x)^2 = 16 - 8x + x^2$, so
$$x^2(4 - x)^2 = 16x^2 - 8x^3 + x^4$$
and
$$E(X^2) = \frac{15}{512}\int_0^4 (16x^4 - 8x^5 + x^6)\,dx = \frac{15}{512}\left[\frac{16x^5}{5} - \frac{8x^6}{6} + \frac{x^7}{7}\right]_0^4.$$
Evaluating at 4,
$$\frac{16\cdot4^5}{5} - \frac{8\cdot4^6}{6} + \frac{4^7}{7} = \frac{16384}{5} - \frac{16384}{3} + \frac{16384}{7} = 16384\left(\frac{21 - 35 + 15}{105}\right) = \frac{16384}{105}.$$
Hence
$$E(X^2) = \frac{15}{512}\cdot\frac{16384}{105} = \frac{15\cdot32}{105} = \frac{480}{105} = \frac{32}{7}.$$

$$\boxed{E(X) = 2 \qquad E(X^2) = \frac{32}{7}}$$
