---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q344
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q344.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 185 / book p. 176)
has_diagram: false
---

## Problem

An object thrown from the edge of a 100-foot cliff follows the path given by $y = -\frac{x^{2}}{10} + x + 100$. An observer stands 2 feet from the bottom of the cliff.

(a) Find the position of the object when it is closest to the observer.

(b) Find the position of the object when it is farthest from the observer.

## Hint

With the observer at $(2,0)$, minimize and maximize $D^{2}(x) = (x - 2)^{2} + y^{2}$ along the path.

## Solution

Put the base of the cliff at the origin, so the observer is at $(2,0)$ and the object is at $(x, y)$ with $y = 100 + x - \frac{x^{2}}{10}$. The object lands where $y = 0$, that is $x = \frac{10 + \sqrt{4100}}{2} \approx 37.02$. The squared distance to the observer is

$$f(x) = (x - 2)^{2} + \left(100 + x - \frac{x^{2}}{10}\right)^{2}.$$

Differentiating and simplifying,

$$f'(x) = \frac{1}{25}x^{3} - \frac{3}{5}x^{2} - 36x + 196,$$

and $f'(x) = 0$ has the two relevant positive roots $x \approx 5.154$ and $x \approx 36.148$ (the third root is negative). Comparing with the endpoints:

$$f(5.154) \approx 10515 \ (\text{local maximum}), \quad f(36.148) \approx 1196 \ (\text{local minimum}),$$

while $f(0) = 10004$ and $f(37.02) \approx 1226$. Hence:

(a) The object is closest to the observer at

$$\boxed{(x, y) \approx (36.15,\ 5.48)},$$

at distance $D \approx 34.58$ feet.

(b) The object is farthest from the observer at

$$\boxed{(x, y) \approx (5.15,\ 102.50)},$$

at distance $D \approx 102.55$ feet.
