---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q136"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 36
question_label: "7.3 Exercise 36"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q136.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The shaded region (Figure 3) between one arch of $y = \sin x$, $0 \le x \le \pi$, and the line $y = k$, $0 \le k \le 1$, is revolved about the line $y = k$, generating a solid $S$. Determine $k$ so that $S$ has (a) minimum volume and (b) maximum volume.

## Hint

Washer method about $y = k$: $V(k) = \pi\int_{0}^{\pi}(\sin x-k)^{2}\,dx$. Then optimize over $0 \le k \le 1$.

## Solution

Revolving about $y = k$, the washer at $x$ has radius $\sin x-k$, so

$$V(k) = \pi\int_{0}^{\pi}(\sin x-k)^{2}\,dx = \pi\left(\int_{0}^{\pi}\sin^{2}x\,dx - 2k\int_{0}^{\pi}\sin x\,dx + k^{2}\pi\right) = \pi\left(\frac{\pi}{2}-4k+\pi k^{2}\right).$$

Then

$$V'(k) = \pi(-4+2\pi k), \qquad V''(k) = 2\pi^{2} > 0,$$

so the only critical point $k = \dfrac{2}{\pi}$ gives the minimum

$$V\left(\frac{2}{\pi}\right) = \pi\left(\frac{\pi}{2}-\frac{8}{\pi}+\frac{4}{\pi}\right) = \frac{\pi^{2}}{2}-4.$$

Compare the endpoints: $V(0) = \dfrac{\pi^{2}}{2} \approx 4.93$ and $V(1) = \pi\left(\dfrac{3\pi}{2}-4\right) \approx 2.24$.

$$\boxed{\text{(a) minimum at } k = \frac{2}{\pi}, \qquad \text{(b) maximum at } k = 0}$$
