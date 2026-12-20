---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q150"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q150.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{\pi}{8}\sin(\pi x/4), & \text{if } 0 \le x \le 4 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Build the CDF first by integrating $f$ from 0 to $x$, then use $P(X \ge 2) = 1 - F(2)$. The density is symmetric about 2, which gives the mean.

## Solution

The density satisfies $f(4 - x) = f(x)$, since $\sin(\pi(4-x)/4) = \sin(\pi - \pi x/4) = \sin(\pi x/4)$, so it is symmetric about 2.

(a) For $0 \le x \le 4$,
$$F(x) = \int_0^x \frac{\pi}{8}\sin(\pi t/4)\,dt = \frac{\pi}{8}\cdot\frac{4}{\pi}\left[-\cos(\pi t/4)\right]_0^x = \frac{1 - \cos(\pi x/4)}{2}.$$
Then $F(2) = (1 - \cos(\pi/2))/2 = 1/2$, so
$$P(X \ge 2) = 1 - \frac{1}{2} = \frac{1}{2}.$$

(b) By symmetry about 2, $E(X) = 2$. Directly, with $u = \pi x/4$,
$$E(X) = \int_0^4 x \cdot \frac{\pi}{8}\sin(\pi x/4)\,dx = \frac{2}{\pi}\int_0^{\pi} u\sin u\,du = \frac{2}{\pi}\cdot\pi = 2.$$

(c) From the integration above,
$$F(x) = \begin{cases} 0, & x < 0 \\ \frac{1 - \cos(\pi x/4)}{2}, & 0 \le x \le 4 \\ 1, & x > 4 \end{cases}$$

$$\boxed{(a)\ \frac{1}{2} \qquad (b)\ 2 \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{1-\cos(\pi x/4)}{2}, & 0 \le x \le 4 \\ 1, & x > 4 \end{cases}}$$
