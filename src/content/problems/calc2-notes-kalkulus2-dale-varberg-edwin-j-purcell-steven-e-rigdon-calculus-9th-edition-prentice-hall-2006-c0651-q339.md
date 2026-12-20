---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q339"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 339
question_label: "13.2 Exercise 36"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q339.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

Find the volume of the solid trapped between the surface $z=\cos x\cos y$ and the $xy$-plane, where $-\pi\le x\le \pi$, $-\pi\le y\le \pi$.

## Hint

The surface lies above the plane on part of the square and below it on another part, so the volume is the double integral of $|\cos x\cos y|$.

## Solution

The solid between the surface and the $xy$-plane has volume
$$V = \int_{-\pi}^{\pi}\int_{-\pi}^{\pi} |\cos x\cos y|\,dy\,dx = \left(\int_{-\pi}^{\pi} |\cos x|\,dx\right)\left(\int_{-\pi}^{\pi} |\cos y|\,dy\right).$$
Since $|\cos t|$ has period $\pi$ and $\int_0^{\pi}|\cos t|\,dt = 2$, the integral over $[-\pi,\pi]$ (two periods) equals $4$. Hence
$$V = 4\cdot 4 = 16.$$
