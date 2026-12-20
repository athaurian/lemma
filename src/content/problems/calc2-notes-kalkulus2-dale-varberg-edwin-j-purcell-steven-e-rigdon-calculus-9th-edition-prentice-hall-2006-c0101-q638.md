---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q638
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Problem Set 2.6"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-ps26
question_number: 38
question_label: '38'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 139 / book p. 130)"
has_diagram: false
---

## Problem

Explain why an object moving along a line is slowing down when its velocity and acceleration have opposite signs (see Problem 37).

## Hint

The speed is $|v(t)|$. Consider how $v$ changes when $a = v'$ pushes it toward zero rather than away from zero.

## Solution

The speed of the object is $|v(t)|$, and slowing down means that $|v|$ is decreasing.

Suppose $v > 0$ and $a < 0$. Since $a = v'$, the velocity is decreasing, and while $v$ stays positive the speed equals $v$, so the speed decreases. The object moves right more and more slowly.

Suppose $v < 0$ and $a > 0$. Then $v' > 0$, so the velocity is increasing, for example from $-5$ to $-4$ to $-3$. While $v$ is negative the speed is $-v$, which is decreasing. The object moves left more and more slowly.

In both cases the acceleration points opposite to the velocity, so it works against the motion and reduces the speed.

Formally, since $v^2 = |v|^2$,

$$\dfrac{d}{dt}(v^2) = 2va$$

The squared speed decreases exactly when $va < 0$, which is exactly when $v$ and $a$ have opposite signs, and $|v|$ decreases together with $v^2$. When $v = 0$ the object is momentarily at rest and the question of slowing down does not apply.
