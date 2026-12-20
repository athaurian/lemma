---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q449"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 59
question_label: "10.4 Exercise 59"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

59. Modify the text discussion of the cycloid (and its accompanying diagram) to handle the case where the point $P$ is $b < a$ units from the center of the wheel. Show that the corresponding parametric equations are
$$x = at - b\sin t, \qquad y = a - b\cos t$$
Sketch the graph of these equations (called a curate cycloid) when $a = 8$ and $b = 4$.

## Hint

Track the center of the wheel and then the vector from the center to $P$. Only the length of that vector changes from the standard cycloid discussion, where it equals $a$.

## Solution

Let the wheel of radius $a$ roll along the $x$-axis and let $t$ be the angle through which it has turned. The center of the wheel is then
$$C = (at, a),$$
because the wheel advances a distance $at$ while its center stays at height $a$.

Take $P$ at the bottom of the wheel, $P = (0, 0)$, when $t = 0$. The vector from the center to $P$ has length $b$, points straight down at $t = 0$, and rotates clockwise with the wheel, so at time $t$ it is
$$b\left(\cos\left(-\frac{\pi}{2} - t\right), \sin\left(-\frac{\pi}{2} - t\right)\right) = b(-\sin t, -\cos t).$$
Adding this to the center,
$$x = at - b\sin t, \qquad y = a - b\cos t.$$
For $b = a$ this is the ordinary cycloid $x = a(t - \sin t)$, $y = a(1 - \cos t)$.

Sketch for $a = 8$, $b = 4$: here $dx/dt = 8 - 4\cos t > 0$, so the point always moves forward. The path is a wavy curve between $y = a - b = 4$ and $y = a + b = 12$, touching $y = 4$ at $t = 0, 2\pi, \ldots$ and reaching $y = 12$ at $t = \pi, 3\pi, \ldots$. Each arch advances $16\pi$ horizontally, with flatter troughs and rounder crests than the ordinary cycloid.
