---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q153"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q153.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{81}{40}x^{-3}, & \text{if } 1 \le x \le 9 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Integrate $x^{-3}$ with the power rule. The CDF is $F(x) = \int_1^x f(t)\,dt$ on the support.

## Solution

(a) 
$$P(X \ge 2) = \int_2^9 \frac{81}{40}x^{-3}\,dx = \frac{81}{40}\left[-\frac{1}{2x^2}\right]_2^9 = \frac{81}{40}\left(\frac{1}{8} - \frac{1}{162}\right) = \frac{81}{40}\cdot\frac{77}{648} = \frac{77}{320}.$$

(b) 
$$E(X) = \int_1^9 x\cdot\frac{81}{40}x^{-3}\,dx = \frac{81}{40}\int_1^9 x^{-2}\,dx = \frac{81}{40}\left[-\frac{1}{x}\right]_1^9 = \frac{81}{40}\cdot\frac{8}{9} = \frac{9}{5}.$$

(c) For $1 \le x \le 9$,
$$F(x) = \int_1^x \frac{81}{40}t^{-3}\,dt = \frac{81}{40}\left[-\frac{1}{2t^2}\right]_1^x = \frac{81}{80}\left(1 - \frac{1}{x^2}\right).$$
Thus $F(x) = 0$ for $x < 1$, $F(x) = \frac{81}{80}\left(1 - \frac{1}{x^2}\right)$ for $1 \le x \le 9$, and $F(x) = 1$ for $x > 9$.

$$\boxed{(a)\ \frac{77}{320} \qquad (b)\ \frac{9}{5} \qquad (c)\ F(x) = \begin{cases} 0, & x < 1 \\ \frac{81}{80}\left(1 - \frac{1}{x^2}\right), & 1 \le x \le 9 \\ 1, & x > 9 \end{cases}}$$
