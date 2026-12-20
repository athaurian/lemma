---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q145"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 41
question_label: "13.7 Exercise 41"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

**Soda Can Problem** A full soda can of height $h$ stands on the $xy$-plane. Punch a hole in the base and watch $\bar z$ (the $z$-coordinate of the center of mass) as the soda leaks away. Starting at $h/2$, $\bar z$ gradually drops to a minimum and then rises back to $h/2$ when the can is empty. Show that $\bar z$ is least when it coincides with the height of the soda. (Do not neglect the mass of the can itself.) Would the same conclusion hold for a soda bottle? Hint: Don't calculate; think geometrically.

## Hint

Think of the system as two masses: the can (with its own center of mass) and the soda, whose center of mass is at half the soda height.

## Solution

Let $M$ be the mass of the can, with center of mass at height $c$, and let $m(s)$ be the mass of the remaining soda when its level is $s$, with center of mass at $s/2$. The center of mass of the system is $$\bar z(s) = \frac{M c + m(s)\,s/2}{M + m(s)}.$$ Differentiate with respect to $s$ (with $m'<0$ since the soda is draining): $$\bar z'(s) = \frac{m'(s)\left[\frac{s}{2}(M+m) - (Mc + m\frac{s}{2})\right]}{(M+m)^2} = \frac{m'(s)\,M\left(\frac{s}{2}-c\right)}{(M+m)^2}.$$ Since $m'<0$, $\bar z'(s)=0$ exactly when $s/2=c$, and at that point $\bar z = c = s/2$: the minimum occurs when the center of mass of the system coincides with the center of mass of the soda, that is, with half the soda height. As $s$ decreases through $2c$ the derivative changes sign from negative to positive, so this is indeed the minimum.

For a bottle the soda's center of mass is not simply half its height (the cross-section varies), so $\bar z$ is least when it equals the center of mass of the remaining soda, which need not be at half the soda height. The geometric argument still says that the minimum occurs when the two centers of mass coincide, so the conclusion "least when $\bar z$ equals the height of the soda's center of mass" holds, but not "half the soda height".
