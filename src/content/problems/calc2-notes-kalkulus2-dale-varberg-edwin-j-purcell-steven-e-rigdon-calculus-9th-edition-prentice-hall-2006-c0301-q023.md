---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q023"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q023.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

Let $R$ be the region bounded by $y = x^2$ and $y = x$. Find the volume of the solid that results when $R$ is revolved around:

(a) the $x$-axis;

(b) the $y$-axis;

(c) the line $y = x$.

## Hint

The curves meet at $x = 0$ and $x = 1$, with $x^2 \le x$ on that interval. For (c), the distance from a point $(x, y)$ to the line $y = x$ is $(x - y)/\sqrt{2}$, so integrate that distance over $R$.

## Solution

The region is
$$R = \left\{(x, y) : 0 \le x \le 1,\ x^2 \le y \le x\right\}.$$

(a) About the $x$-axis, a vertical slice gives a washer with outer radius $x$ and inner radius $x^2$:
$$V = \pi\int_{0}^{1}\left(x^2 - x^4\right)dx = \pi\left(\frac{1}{3} - \frac{1}{5}\right) = \frac{2\pi}{15}.$$

(b) About the $y$-axis, a vertical slice gives a shell with radius $x$ and height $x - x^2$:
$$V = 2\pi\int_{0}^{1} x\left(x - x^2\right)dx = 2\pi\left(\frac{1}{3} - \frac{1}{4}\right) = \frac{\pi}{6}.$$

(c) About the line $y = x$, take thin strips of $R$ parallel to that line. A strip at distance $v$ from the line sweeps a shell of volume approximately $2\pi v$ times the strip area, so
$$V = 2\pi\iint_{R} \frac{x - y}{\sqrt{2}}\,dA = \sqrt{2}\pi\int_{0}^{1}\int_{x^2}^{x}(x - y)\,dy\,dx.$$

The inner integral is
$$\int_{x^2}^{x}(x - y)\,dy = \left[xy - \frac{y^2}{2}\right]_{x^2}^{x} = \frac{x^2}{2} - x^3 + \frac{x^4}{2}.$$

Hence
$$V = \sqrt{2}\pi\int_{0}^{1}\left(\frac{x^2}{2} - x^3 + \frac{x^4}{2}\right)dx = \sqrt{2}\pi\left(\frac{1}{6} - \frac{1}{4} + \frac{1}{10}\right) = \sqrt{2}\pi \cdot \frac{1}{60} = \frac{\sqrt{2}\pi}{60}.$$

The three volumes are $\boxed{\frac{2\pi}{15}}$, $\boxed{\frac{\pi}{6}}$, and $\boxed{\frac{\sqrt{2}\pi}{60}}$.
