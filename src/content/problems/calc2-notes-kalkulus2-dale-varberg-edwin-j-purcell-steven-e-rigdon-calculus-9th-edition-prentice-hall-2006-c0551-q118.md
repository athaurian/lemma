---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q118"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 26
question_label: "10.7 Exercise 26"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

26. Let $r = f(\theta)$, where $f$ is continuous on the closed interval $[\alpha, \beta]$. Derive the following formula for the length $L$ of the corresponding polar curve from $\theta = \alpha$ to $\theta = \beta$.

$$L = \int_\alpha^\beta \sqrt{[f(\theta)]^2 + [f'(\theta)]^2}\,d\theta$$

## Hint

Start from $ds^2 = dx^2 + dy^2$ with $x = f(\theta)\cos\theta$ and $y = f(\theta)\sin\theta$.

## Solution

With $x = f(\theta)\cos\theta$ and $y = f(\theta)\sin\theta$,

$$dx = (f'\cos\theta - f\sin\theta)\,d\theta, \qquad dy = (f'\sin\theta + f\cos\theta)\,d\theta.$$

Squaring and adding, the cross terms cancel:

$$dx^2 + dy^2 = \left(f'^2\cos^2\theta - 2ff'\sin\theta\cos\theta + f^2\sin^2\theta\right)d\theta^2 + \left(f'^2\sin^2\theta + 2ff'\sin\theta\cos\theta + f^2\cos^2\theta\right)d\theta^2 = (f^2 + f'^2)\,d\theta^2.$$

Therefore $ds = \sqrt{f(\theta)^2 + f'(\theta)^2}\,d\theta$ and

$$L = \int_\alpha^\beta \sqrt{[f(\theta)]^2 + [f'(\theta)]^2}\,d\theta.$$