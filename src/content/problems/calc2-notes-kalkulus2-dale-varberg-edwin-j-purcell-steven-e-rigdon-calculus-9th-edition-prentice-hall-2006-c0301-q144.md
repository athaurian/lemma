---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q144"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q144.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{1}{20}, & \text{if } 0 \le x \le 20 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Integrate the density to get probabilities and $E(X) = \int x f(x)\,dx$. The CDF is $F(x) = \int_0^x f(t)\,dt$ on the support.

## Solution

The density is constant on $[0, 20]$, so $X$ is uniform there.

(a) 
$$P(X \ge 2) = \int_2^{20} \frac{1}{20}\,dx = \frac{18}{20} = \frac{9}{10}.$$

(b) 
$$E(X) = \int_0^{20} x \cdot \frac{1}{20}\,dx = \frac{1}{20}\left[\frac{x^2}{2}\right]_0^{20} = \frac{200}{20} = 10.$$

(c) For $0 \le x \le 20$,
$$F(x) = \int_0^x \frac{1}{20}\,dt = \frac{x}{20},$$
so $F(x) = 0$ for $x < 0$, $F(x) = x/20$ for $0 \le x \le 20$, and $F(x) = 1$ for $x > 20$.

$$\boxed{(a)\ \frac{9}{10} \qquad (b)\ 10 \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \frac{x}{20}, & 0 \le x \le 20 \\ 1, & x > 20 \end{cases}}$$
