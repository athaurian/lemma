---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q151"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q151.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 329)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-18, a PDF for a continuous random variable $X$ is given. Use the PDF to find (a) $P(X \ge 2)$, (b) $E(X)$, and (c) the CDF.

$$f(x) = \begin{cases} \frac{\pi}{8}\cos(\pi x/8), & \text{if } 0 \le x \le 4 \\ 0, & \text{otherwise} \end{cases}$$

## Hint

Build the CDF first by integrating $f$ from 0 to $x$, then use $P(X \ge 2) = 1 - F(2)$. For the mean, integrate by parts.

## Solution

(a) For $0 \le x \le 4$,
$$F(x) = \int_0^x \frac{\pi}{8}\cos(\pi t/8)\,dt = \frac{\pi}{8}\cdot\frac{8}{\pi}\left[\sin(\pi t/8)\right]_0^x = \sin(\pi x/8).$$
Then $F(2) = \sin(\pi/4) = \sqrt{2}/2$, so
$$P(X \ge 2) = 1 - \frac{\sqrt{2}}{2}.$$

(b) With $u = \pi x/8$, so $x = 8u/\pi$ and $dx = 8\,du/\pi$,
$$E(X) = \int_0^4 x\cdot\frac{\pi}{8}\cos(\pi x/8)\,dx = \frac{8}{\pi}\int_0^{\pi/2} u\cos u\,du.$$
Since $\int u\cos u\,du = u\sin u + \cos u$,
$$E(X) = \frac{8}{\pi}\left[u\sin u + \cos u\right]_0^{\pi/2} = \frac{8}{\pi}\left(\frac{\pi}{2} - 1\right) = 4 - \frac{8}{\pi}.$$

(c) From the integration above,
$$F(x) = \begin{cases} 0, & x < 0 \\ \sin(\pi x/8), & 0 \le x \le 4 \\ 1, & x > 4 \end{cases}$$

$$\boxed{(a)\ 1 - \frac{\sqrt{2}}{2} \qquad (b)\ 4 - \frac{8}{\pi} \qquad (c)\ F(x) = \begin{cases} 0, & x < 0 \\ \sin(\pi x/8), & 0 \le x \le 4 \\ 1, & x > 4 \end{cases}}$$
