---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q46"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 7
question_label: "13.5 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q46.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, find the mass $m$ and center of mass $(\bar{x},\bar{y})$ of the lamina bounded by the given curves and with the indicated density.

$r=2\sin\theta$; $\delta(r,\theta)=r$

## Hint

The circle $r=2\sin\theta$ has radius $1$ centered at $(0,1)$ and is swept for $0\le\theta\le\pi$.

## Solution

With $dA=r\,dr\,d\theta$ and $\delta=r$, $$m=\int_0^{\pi}\int_0^{2\sin\theta} r^2\,dr\,d\theta = \frac{8}{3}\int_0^{\pi}\sin^3\theta\,d\theta = \frac{32}{9}$$ By symmetry $\bar{x}=0$. $$M_x=\int_0^{\pi}\int_0^{2\sin\theta} r^3\sin\theta\,dr\,d\theta = 4\int_0^{\pi}\sin^5\theta\,d\theta = \frac{64}{15}$$ $$\bar{y}=\frac{64/15}{32/9}=\boxed{\frac{6}{5}}$$
