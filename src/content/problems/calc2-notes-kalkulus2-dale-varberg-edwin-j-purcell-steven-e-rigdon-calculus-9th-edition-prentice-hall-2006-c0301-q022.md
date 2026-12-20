---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q022"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q022.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

The region bounded by $y = 2 + \sin x$, $y = 0$, $x = 0$, and $x = 2\pi$ is revolved about the $y$-axis. Find the volume that results. Hint: $\int x\sin x\,dx = \sin x - x\cos x + C$.

## Hint

A vertical slice at $x$ sweeps a shell of radius $x$ and height $2 + \sin x$. Split the integrand and use the given antiderivative.

## Solution

The region is $0 \le x \le 2\pi$ with $0 \le y \le 2 + \sin x$. A vertical slice at $x$ sweeps a shell of radius $x$ and height $2 + \sin x$, so
$$V = 2\pi\int_{0}^{2\pi} x\left(2 + \sin x\right)dx = 2\pi\left[2\int_{0}^{2\pi}x\,dx + \int_{0}^{2\pi}x\sin x\,dx\right].$$

The first integral is
$$2\int_{0}^{2\pi}x\,dx = \left[x^2\right]_{0}^{2\pi} = 4\pi^2.$$

For the second, the given antiderivative gives
$$\int_{0}^{2\pi}x\sin x\,dx = \left[\sin x - x\cos x\right]_{0}^{2\pi} = (0 - 2\pi) - (0 - 0) = -2\pi.$$

Therefore
$$V = 2\pi\left(4\pi^2 - 2\pi\right) = \boxed{8\pi^3 - 4\pi^2}.$$
