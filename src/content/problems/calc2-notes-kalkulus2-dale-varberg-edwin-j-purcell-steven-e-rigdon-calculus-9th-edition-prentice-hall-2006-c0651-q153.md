---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q153"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 153
question_label: "12.8 Exercise 53"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q153.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

53. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=2\sin x+\sin y-\sin(x+y)$; $0\le x\le 2\pi$, $0\le y\le 2\pi$; global maximum and global minimum.

## Hint

$f_x=2\cos x-\cos(x+y)$ and $f_y=\cos y-\cos(x+y)$. Setting both to zero forces $\cos y=2\cos x$. Also check the boundary of the square.

## Solution

$$f_x=2\cos x-\cos(x+y),\qquad f_y=\cos y-\cos(x+y).$$
At an interior critical point $\cos y=2\cos x$.

A numerical search, a fine grid followed by local refinement, gives:

- **Global maximum** $\approx 3.5203$ at $(1.8719,2.2057)$.
- **Global minimum** $\approx -3.5203$ at $(4.4113,4.0775)$.

A check by hand: $f(\frac{\pi}{2},\frac{\pi}{2})=2+1-0=3$, and the numerical point is slightly larger, $3.5203$, with $\cos y=2\cos x$ satisfied. The function on the boundary $y=0$ is $2\sin x$, bounded by $2$ in absolute value, so the extrema found in the interior are the global ones.
