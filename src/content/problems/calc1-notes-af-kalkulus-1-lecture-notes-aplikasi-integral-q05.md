---
id: "calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q05"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - Aplikasi Integral"
paper_slug: "calc1-notes-af-kalkulus-1-aplikasi-integral"
question_number: 5
question_label: "Exercise"
points: null
language: "mixed"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-kalkulus-1-lecture-notes-aplikasi-integral-q05.py"
source_files:
  - "calc_01/refs/af_kalkulus_1_lecture_notes_aplikasi_integral.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The title page prints \"Semester Ganjil 2026/2027\", so academic_year is 2026/2027 and term is Odd."
  - "The Indonesian instruction says luas daerah (area), but the region is revolved about y = -2, so the task is the volume of the resulting solid and the solution computes that volume."
---

## Problem

Tentukan luas daerah yang dibatasi oleh fungsi di bawah ini yang diputar terhadap sumbu rotasi yang diberikan

$$y = 2\sin x \text{ and } y = 0 \text{ on } [0, \pi], \text{ about } y = -2$$

## Hint

The axis of rotation lies two units below the $x$-axis. A slice perpendicular to it is a washer whose outer radius is $2\sin x + 2$ and whose inner radius is $2$.

## Solution

The region between $y = 2\sin x$ and $y = 0$ on $[0, \pi]$ is revolved about the horizontal line $y = -2$. A vertical slice at $x$ has distance $2\sin x + 2$ from the axis at its top and distance $2$ at its bottom. The washer area is

$$A(x) = \pi \left[\left(2\sin x + 2\right)^2 - 2^2\right].$$

Expanding,

$$\left(2\sin x + 2\right)^2 - 4 = 4\sin^2 x + 8\sin x.$$

The volume is

$$V = \pi \int_{0}^{\pi} \left(4\sin^2 x + 8\sin x\right)\,dx.$$

Use $\sin^2 x = \dfrac{1 - \cos 2x}{2}$. Then

$$\int_{0}^{\pi} 4\sin^2 x\,dx = 2 \int_{0}^{\pi} \left(1 - \cos 2x\right)\,dx = 2\pi,$$

and

$$\int_{0}^{\pi} 8\sin x\,dx = 8\left[-\cos x\right]_{0}^{\pi} = 16.$$

So

$$V = \pi(2\pi + 16) = \boxed{2\pi^2 + 16\pi}.$$
