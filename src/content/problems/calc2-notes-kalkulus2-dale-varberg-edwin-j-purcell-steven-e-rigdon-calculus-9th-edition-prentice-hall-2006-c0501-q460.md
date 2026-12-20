---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q460"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 70
question_label: "10.4 Exercise 70"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

70. Use the results from Problems 67-69 (and additional ones if necessary) to explain how the number of times the curve touches the sides or corners of the square for $0 \le t < 2\pi$ is related to the ratio $a/b$. Hint: If a curve touches a corner of a square, it counts as one-half a contact.

## Hint

Count how often $x = \cos at$ equals $\pm 1$ and how often $y = \sin bt$ equals $\pm 1$ in one period. Then think about what happens at a corner, where both conditions hold at once.

## Solution

For $x = \cos at$ on $0 \le t < 2\pi$, the condition $x = \pm 1$ holds at exactly $2a$ values of $t$, since each of the $a$ oscillations reaches $+1$ and $-1$ once. Similarly $y = \sin bt$ equals $\pm 1$ at exactly $2b$ values. Hence
$$\frac{\text{vertical touches}}{\text{horizontal touches}} = \frac{2a}{2b} = \frac{a}{b},$$
so the touch counts reproduce the frequency ratio $a/b$.

If $\gcd(a, b) = g$, the figure closes after $\frac{2\pi}{g}$ and is retraced $g$ times, so the number of distinct contacts is $\frac{2a}{g}$ vertically and $\frac{2b}{g}$ horizontally, still in ratio $a/b$.

A corner of the square is a point where $x = \pm 1$ and $y = \pm 1$ at the same time. As a geometric point it is a single contact, but it is counted once as a vertical touch and once as a horizontal touch. When contacts are counted as distinct points, a corner therefore contributes one-half to each border count, which explains the hint. For example, in Problem 67(b) the counts $6$ and $10$ have ratio $3:5 = a:b$, and in Problem 67(d) the counts $4$ and $18$ have ratio $2:9 = a:b$.
