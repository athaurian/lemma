---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q130"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 37
question_label: "3.9 Exercise 37"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q130.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

At $t = 0$, a ball was dropped from a height of 16 feet. It hit the floor and rebounded to a height of 9 feet (Figure 4).

(a) Find a two-part formula for the velocity $v(t)$ that is valid until the ball hits the floor a second time.

(b) At what two times was the ball at height 9 feet?

## Hint

With $a = -32$: the drop takes 1 s, and the rebound speed to reach 9 ft is $\sqrt{2(32)(9)}$.

## Solution

Take upward as positive, with $a = -32$ ft/s$^2$ and $s$ measured from the floor.

**First fall:** $s = 16 - 16t^2$, so the ball hits the floor at $t = 1$ with $v = -32$ ft/s.

**Rebound to 9 ft:** the needed initial speed $u$ satisfies $u^2 = 2(32)(9)$, so $u = 24$ ft/s.

**(a)** For the rebound phase $v = 24 - 32(t-1)$; the ball is back on the floor when $24\tau - 16\tau^2 = 0$ (with $\tau = t - 1$), which gives $\tau = \frac32$, i.e. $t = \frac52$. Hence
$$v(t) = \begin{cases} -32t, & 0 \le t < 1, \\ 56 - 32t, & 1 \le t < \tfrac52. \end{cases}$$

**(b)** During the fall: $16 - 16t^2 = 9 \Rightarrow t = \frac{\sqrt7}{4} \approx 0.661$. During the rebound: $24\tau - 16\tau^2 = 9 \Rightarrow (4\tau - 3)^2 = 0 \Rightarrow \tau = \frac34$, i.e. $t = \frac74 = 1.75$ (the ball just reaches 9 ft, its maximum).

So the ball is at height 9 ft at $\boxed{t = \frac{\sqrt7}{4} \approx 0.661 \text{ s}}$ and $\boxed{t = \frac74 = 1.75 \text{ s}}$.
