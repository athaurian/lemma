---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q149"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q149.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} (8 - x)/32, & \text{if } 0 \le x \le 8 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Build the CDF first by integrating $f$ from 0 to $x$, then use $P(X \ge 2) = 1 - F(2)$. For the mean, integrate $x f(x)$ over $[0,8]$.

## Solution

(a) For $0 \le x \le 8$,
$$F(x) = \int_0^x \frac{8 - t}{32}\,dt = \frac{1}{32}\left[8t - \frac{t^2}{2}\right]_0^x = \frac{16x - x^2}{64}.$$
Then
$$F(2) = \frac{32 - 4}{64} = \frac{7}{16},$$
so
$$P(X \ge 2) = 1 - \frac{7}{16} = \frac{9}{16}.$$

(b) 
$$E(X) = \int_0^8 x \cdot \frac{8 - x}{32}\,dx = \frac{1}{32}\left[\frac{8x^2}{2} - \frac{x^3}{3}\right]_0^8 = \frac{1}{32}\left(256 - \frac{512}{3}\right) = \frac{1}{32}\cdot\frac{256}{3} = \frac{8}{3}.$$

(c) From the integration above,
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{x(16 - x)}{64}, & 0 \le x \le 8 \\ 1, & x > 8 \end{cases}$$

$$\boxed{(a)\ \frac{9}{16} \qquad (b)\ \frac{8}{3} \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{x(16-x)}{64}, & 0 \le x \le 8 \\ 1, & x > 8 \end{cases}}$$
