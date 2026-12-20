---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q097"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q097.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 317)"
rubric_files: []
has_diagram: false
---

## Problem

A conical buoy weighs $m$ pounds and floats with its vertex $V$ down and $h$ feet below the surface of the water (Figure 20). A boat crane lifts the buoy to the deck so that $V$ is 15 feet above the water surface. How much work is done? Hint: Use Archimedes' Principle, which says that the force required to hold the buoy $y$ feet above its original position ($0 \le y \le h$) is equal to its weight minus the weight of the water displaced by the buoy.

## Hint

Let $a$ be the radius of the buoy at the water line. While it is being lifted, the submerged part is a cone of height $h-y$, and its radius shrinks in proportion.

## Solution

Let $a$ be the radius at the water line and $\delta$ the weight density of water. Since the buoy floats,

$$m = \delta\cdot\frac{1}{3}\pi a^2 h.$$

When $V$ is $y$ feet above its original position, $0 \le y \le h$, the submerged cone has height $h-y$ and radius $a\frac{h-y}{h}$. For that position the displaced volume is $\frac{1}{3}\pi a^2\frac{(h-y)^3}{h^2}$, and the force needed to keep the buoy at that level is

$$F(y) = m-\delta\cdot\frac{1}{3}\pi a^2\frac{(h-y)^3}{h^2} = m\left[1-\frac{(h-y)^3}{h^3}\right].$$

The work to raise the buoy until $V$ reaches the surface is

$$W_1 = \int_0^h m\left[1-\frac{(h-y)^3}{h^3}\right]dy = mh-\frac{mh}{4} = \frac{3mh}{4}.$$

Once $V$ is at the surface the buoy hangs free of the water, so the remaining 15 feet take force $m$:

$$W_2 = 15m.$$

Altogether,

$$W = W_1+W_2 = m\left(15+\frac{3h}{4}\right).$$

\boxed{W = m\left(15+\frac{3h}{4}\right)\ \text{ft-lb}}
