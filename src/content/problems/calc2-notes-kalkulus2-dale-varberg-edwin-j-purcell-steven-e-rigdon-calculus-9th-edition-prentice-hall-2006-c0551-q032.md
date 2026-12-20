---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps105"
question_number: 40
question_label: "10.5 Exercise 40"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

40. Let $r_1$ and $r_2$ be the minimum and maximum distances (perihelion and aphelion, respectively) of the ellipse $r = \frac{ed}{1 + e\cos(\theta - \theta_0)}$ from a focus. Show that

(a) $r_1 = ed/(1 + e)$, $r_2 = ed/(1 - e)$,

(b) major diameter $= 2ed/(1 - e^2)$ and minor diameter $= 2ed/\sqrt{1 - e^2}$.

## Hint

The distances from the focus are extremal at $\cos(\theta - \theta_0) = 1$ and $-1$. For the minor diameter use the latus rectum from Problem 39 with the relation $b^2 = a^2 - c^2$.

## Solution

(a) Since $0 \le e < 1$, the denominator $1 + e\cos\phi$ is largest at $\cos\phi = -1$ and smallest at $\cos\phi = 1$. Hence

$$r_1 = \frac{ed}{1 + e}, \qquad r_2 = \frac{ed}{1 - e}.$$

(b) The major diameter is

$$r_1 + r_2 = ed\left(\frac{1}{1 + e} + \frac{1}{1 - e}\right) = \frac{2ed}{1 - e^2}.$$

The semi-major axis is $a = ed/(1 - e^2)$ and the focal distance is $c = ae = e^2d/(1 - e^2)$. Therefore

$$b^2 = a^2 - c^2 = \frac{e^2d^2}{(1 - e^2)^2}(1 - e^2) = \frac{e^2d^2}{1 - e^2},$$

so the minor diameter is $2b = 2ed/\sqrt{1 - e^2}$.