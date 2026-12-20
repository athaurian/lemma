---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 33
question_label: "3.9 Exercise 33"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Starting from rest, a bus increases speed at constant acceleration $a_1$, then travels at constant speed $v_m$, and finally brakes to a stop at constant acceleration $a_2$ ($a_2 < 0$). It took 4 minutes to travel the 2 miles between stop C and stop D and then 3 minutes to go the 1.4 miles between stop D and stop E.

(a) Sketch the graph of the velocity $v$ as a function of time $t$, $0 \le t \le 7$.

(b) Find the maximum speed $v_m$.

(c) If $a_1 = -a_2 = a$, evaluate $a$.

## Hint

The area under the trapezoid is the distance; on each trip the area is $v_m T - \frac{v_m^2}{2}\left(\frac{1}{a_1} + \frac{1}{|a_2|}\right)$.

## Solution

**(a)** On $[0,4]$ the graph rises linearly from $0$ to $v_m$, stays flat, and falls linearly to $0$ at $t = 4$; the same trapezoid shape repeats on $[4,7]$ with smaller flat part.

**(b)** Let $a_1, a_2' = |a_2|$ and $t_1 = v_m/a_1$, $t_2 = v_m/a_2'$ be the acceleration and braking times of one trip of duration $T$. The area under the trapezoid is
$$v_m T - \frac{v_m^2}{2}\left(\frac{1}{a_1} + \frac{1}{a_2'}\right).$$
For the two trips (distances in miles, time in minutes):
$$2 = 4v_m - \frac{v_m^2}{2}K, \qquad 1.4 = 3v_m - \frac{v_m^2}{2}K,$$
where $K = \frac{1}{a_1} + \frac{1}{a_2'}$. Subtracting gives
$$\boxed{v_m = 0.6 \text{ mi/min} = 36 \text{ mph}}.$$

**(c)** With $v_m = 0.6$: $2 = 2.4 - 0.18K$, so $K = \frac{20}{9}$. If $a_1 = a_2' = a$, then $K = \frac2a$ and
$$a = \frac{2}{20/9} = \boxed{0.9 \text{ mi/min}^2} \approx 1.32 \text{ ft/s}^2.$$
