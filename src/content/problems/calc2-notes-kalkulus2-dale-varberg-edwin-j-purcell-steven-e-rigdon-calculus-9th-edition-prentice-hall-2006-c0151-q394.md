---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q394
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 28
question_label: '28'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 193 / book p. 184)
has_diagram: false
---

## Problem

Sketch the graph of a function $f$ that has the following properties:

(a) $f$ is everywhere continuous;
(b) $f(0) = 0$, $f(1) = 2$;
(c) $f$ is an even function;
(d) $f'(x) > 0$ for $x > 0$;
(e) $f''(x) > 0$ for $x > 0$.

## Hint

Property (c) means the graph is symmetric about the $y$-axis: draw the part for $x > 0$ first (rising, concave up, from $(0,0)$ through $(1,2)$) and then mirror it.

## Solution

For $x > 0$ the graph starts at $(0,0)$, passes through $(1,2)$, rises ($f' > 0$) and bends upward ($f'' > 0$). Since $f$ is even, $f(-x) = f(x)$, so the left half is the mirror image of the right half about the $y$-axis, and necessarily $f' < 0$ for $x < 0$.

A sketch: start high on the left, come down steepening all the way to the bottom at the origin $(0,0)$ (a local minimum), then rise steepening again through $(1,2)$ and beyond. One simple function with exactly these properties is $f(x) = 2x^2$: it is continuous, even, $f(0)=0$, $f(1)=2$, $f'(x)=4x>0$ and $f''(x)=4>0$ for $x>0$.

$$\boxed{\text{a cup-shaped, symmetric graph with minimum } (0,0) \text{ through } (1,2) \text{ and } (-1,2), \text{ e.g. } f(x)=2x^2}$$
