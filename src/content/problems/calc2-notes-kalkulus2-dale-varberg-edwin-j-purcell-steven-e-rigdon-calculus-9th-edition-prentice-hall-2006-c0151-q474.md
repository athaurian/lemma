---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q474
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 52
question_label: '52'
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
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 199 / book p. 190)
has_diagram: false
---

## Problem

A car is stationary at a toll booth. Eighteen minutes later at a point 20 miles down the road the car is clocked at 60 miles per hour. Sketch a possible graph of $v$ versus $t$. Sketch a possible graph of the distance traveled $s$ against $t$. Use the Mean Value Theorem to show that the car must have exceeded the 60 mile per hour speed limit at some time after leaving the toll booth, but before the car was clocked at 60 miles per hour.

## Hint

The average speed over the 18 minutes is $20 \text{ miles} / 0.3 \text{ hr}$; compare it with 60 mph and apply the MVT to the distance function.

## Solution

Average speed over $18$ minutes $= 0.3$ hours:
$$\bar v = \frac{20 - 0}{0.3} = \frac{200}{3} \approx 66.7 \text{ mph}.$$
Let $s(t)$ be the distance traveled at time $t$ (hours), $t \in [0, 0.3]$, with $s(0) = 0$, $s(0.3) = 20$. By the MVT there is $c \in (0,0.3)$ with
$$s'(c) = v(c) = \frac{20}{0.3} = 66.7 \text{ mph} > 60.$$
So the car's speed was about $66.7$ mph at some moment strictly between leaving the booth and being clocked, exceeding the limit.

Sketches: $v(t)$ starts at $0$, rises above $60$, and returns to $60$ at $t = 0.3$; $s(t)$ is increasing, from $0$ to $20$, its slope matching $v$.

$$\boxed{\exists\, c \in (0, 0.3): \ v(c) = \tfrac{200}{3} > 60}$$
