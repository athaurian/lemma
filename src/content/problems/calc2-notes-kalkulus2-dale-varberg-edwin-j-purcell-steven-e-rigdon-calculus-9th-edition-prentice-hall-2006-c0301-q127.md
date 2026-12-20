---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q127"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"

source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

Prove Pappus's Theorem by assuming that the region of area $A$ in Figure 20 is to be revolved about the $y$-axis. Hint: $V = 2\pi\int_a^b xh(x)\,dx$ and $\bar{x} = \int_a^b xh(x)\,dx/A$.

## Hint

Use cylindrical shells: the shell at position $x$ has radius $x$, height $h(x)$, and thickness $dx$.

## Solution

In Figure 20 the region lies between $x = a$ and $x = b$, and its vertical extent at position $x$ is $h(x)$. The area is

$$A = \int_a^b h(x)\,dx.$$

Revolve the region about the $y$-axis. A thin vertical strip at position $x$, of width $dx$ and height $h(x)$, generates a cylindrical shell of radius $x$, height $h(x)$, and thickness $dx$, hence of volume

$$dV = 2\pi x\,h(x)\,dx.$$

Adding all shells,

$$V = 2\pi\int_a^b x\,h(x)\,dx.$$

The $x$-coordinate of the centroid is

$$\bar{x} = \frac{1}{A}\int_a^b x\,h(x)\,dx \quad\Rightarrow\quad \int_a^b x\,h(x)\,dx = \bar{x}A.$$

Substituting into the volume formula gives

$$V = 2\pi\bar{x}A,$$

which is exactly Pappus's Theorem: the volume equals the area times the distance traveled by the centroid. $\blacksquare$
