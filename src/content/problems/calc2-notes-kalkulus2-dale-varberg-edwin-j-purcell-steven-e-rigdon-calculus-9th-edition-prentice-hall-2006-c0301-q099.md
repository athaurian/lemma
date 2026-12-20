---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q099"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 37
question_label: "37"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q099.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 317)"
rubric_files: []
has_diagram: false
---

## Problem

Rather than lifting the buoy of Problem 35 and Figure 20 out of the water, suppose that we attempt to push it down until its top is even with the water level. Assume that $h = 8$, that the top is originally 2 feet above water level, and that the buoy weighs 300 pounds. How much work is required? Hint: You do not need to know $a$ (the radius at water level), but it is helpful to know that $\delta(\frac{1}{3}\pi a^2)(8) = 300$. Archimedes' Principle implies that the force needed to hold the buoy $z$ feet ($0 \le z \le 2$) below floating position is equal to the weight of the additional water displaced.

## Hint

Pushing down $z$ feet submerges a larger cone, of height $8+z$ and radius $a\frac{8+z}{8}$. Only the extra displaced volume matters.

## Solution

When the buoy is $z$ feet below its floating position, $0 \le z \le 2$, the water line cuts the cone at height $8+z$ above $V$, where the radius is $a\frac{8+z}{8}$. The submerged volume is $\frac{1}{3}\pi a^2\frac{(8+z)^3}{64}$, up from $\frac{1}{3}\pi a^2(8)$ when floating, so the additional displaced volume is

$$\frac{1}{3}\pi a^2\frac{(8+z)^3-8^3}{64}.$$

With $\delta\cdot\frac{1}{3}\pi a^2 = \frac{300}{8}$, the required force is

$$F(z) = \delta\cdot\frac{1}{3}\pi a^2\frac{(8+z)^3-512}{64} = \frac{300}{512}\left[(8+z)^3-512\right].$$

The work is

$$W = \frac{300}{512}\int_0^2\left[(8+z)^3-512\right]dz = \frac{300}{512}\left[\frac{(8+z)^4}{4}-512z\right]_0^2 = \frac{300}{512}\left(\frac{10^4-8^4}{4}-1024\right).$$

Since $10^4-8^4 = 10{,}000-4096 = 5904$,

$$W = \frac{300}{512}\left(1476-1024\right) = \frac{300(452)}{512} = \frac{8475}{32} \approx 264.84\ \text{ft-lb}.$$

\boxed{W = \frac{8475}{32} \approx 264.84\ \text{ft-lb}}
