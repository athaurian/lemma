---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q148"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q148.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{3}{64}x^2(4 - x), & \text{if } 0 \le x \le 4 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Build the CDF first by integrating $f$ from 0 to $x$, then use $P(X \ge 2) = 1 - F(2)$. For the mean, integrate $x f(x)$ over $[0,4]$.

## Solution

(a) For $0 \le x \le 4$,
$$F(x) = \int_0^x \frac{3}{64}t^2(4 - t)\,dt = \frac{3}{64}\left[\frac{4t^3}{3} - \frac{t^4}{4}\right]_0^x = \frac{16x^3 - 3x^4}{256}.$$
Then
$$F(2) = \frac{128 - 48}{256} = \frac{80}{256} = \frac{5}{16},$$
so
$$P(X \ge 2) = 1 - \frac{5}{16} = \frac{11}{16}.$$

(b) 
$$E(X) = \int_0^4 x \cdot \frac{3}{64}x^2(4 - x)\,dx = \frac{3}{64}\left[x^4 - \frac{x^5}{5}\right]_0^4 = \frac{3}{64}\left(256 - \frac{1024}{5}\right) = \frac{3}{64}\cdot\frac{256}{5} = \frac{12}{5}.$$

(c) From the integration above,
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^3(16 - 3x)}{256}, & 0 \le x \le 4 \\ 1, & x > 4 \end{cases}$$

$$\boxed{(a)\ \frac{11}{16} \qquad (b)\ \frac{12}{5} \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{x^3(16-3x)}{256}, & 0 \le x \le 4 \\ 1, & x > 4 \end{cases}}$$
