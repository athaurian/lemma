---
id: "calc1-notes-varberg-calculus-c0268-q66"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 66
question_label: "66"
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)"
---

## Problem

Derive the formulas $A_n = \frac12 n r^2\sin(2\pi/n)$ and $B_n = n r^2\tan(\pi/n)$ for the areas of the inscribed and circumscribed regular $n$-sided polygons for a circle of radius $r$. Then show that $\lim_{n\to\infty} A_n$ and $\lim_{n\to\infty} B_n$ are both $\pi r^2$.

## Hint

Split each polygon into $n$ triangles with vertex at the center of the circle, and use $\sin\theta \approx \theta \approx \tan\theta$ for small $\theta$.

## Solution

Inscribed polygon: join the center to the $n$ vertices. Each of the $n$ triangles has two sides of length $r$ enclosing an angle $\frac{2\pi}{n}$, so its area is $\frac12 r^2\sin\frac{2\pi}{n}$ and

$$A_n = \frac12 n r^2\sin\frac{2\pi}{n}.$$

Circumscribed polygon: each of the $n$ triangles has height $r$ and base $2r\tan\frac{\pi}{n}$ (half of the central angle $\frac{2\pi}{n}$ is $\frac{\pi}{n}$), so

$$B_n = n\cdot\frac12\cdot r\cdot 2r\tan\frac{\pi}{n} = n r^2\tan\frac{\pi}{n}.$$

Taking limits, with $\sin\theta/\theta \to 1$ and $\tan\theta/\theta \to 1$ as $\theta \to 0$:

$$\lim_{n\to\infty} A_n = \frac12 r^2\lim_{n\to\infty} n\sin\frac{2\pi}{n} = \frac12 r^2\cdot 2\pi = \pi r^2,$$

$$\lim_{n\to\infty} B_n = r^2\lim_{n\to\infty} n\tan\frac{\pi}{n} = r^2\cdot \pi = \pi r^2.$$
