---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q120"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.9 - Introduction to Differential Equations"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 27
question_label: "3.9 Exercise 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q120.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 218)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Determine the escape velocity for an object launched from each of the following celestial bodies (see Example 5). Here $g \approx 32$ feet per second per second.

$$
\begin{array}{l c c}
\text{Body} & \text{Acceleration of Gravity} & \text{Radius (miles)} \\ \hline
\text{Moon} & -0.165g & 1{,}080 \\
\text{Venus} & -0.85g & 3{,}800 \\
\text{Jupiter} & -2.6g & 43{,}000 \\
\text{Sun} & -28g & 432{,}000
\end{array}
$$

## Hint

Escape velocity is $v_e = \sqrt{2g_{\text{body}} R}$ with $g_{\text{body}}$ the surface gravity and $R$ the radius in feet.

## Solution

From Example 5, $v^2 = \frac{2gR^2}{s} + v_0^2 - 2gR$, so the object escapes when $v_0^2 \ge 2gR$, i.e.
$$v_e = \sqrt{2gR}.$$
Here $g$ is the magnitude of the body's surface gravity and $R$ is in feet ($1$ mile $= 5280$ ft):
- Moon: $g = 0.165(32) = 5.28$, $R = 5{,}702{,}400$ ft: $v_e \approx 7760$ ft/s $\approx \boxed{1.47 \text{ mi/s}}$.
- Venus: $g = 0.85(32) = 27.2$, $R = 20{,}064{,}000$ ft: $v_e \approx 33{,}038$ ft/s $\approx \boxed{6.26 \text{ mi/s}}$.
- Jupiter: $g = 2.6(32) = 83.2$, $R = 227{,}040{,}000$ ft: $v_e \approx 194{,}369$ ft/s $\approx \boxed{36.81 \text{ mi/s}}$.
- Sun: $g = 28(32) = 896$, $R = 2{,}280{,}960{,}000$ ft: $v_e \approx 2{,}021{,}752$ ft/s $\approx \boxed{382.9 \text{ mi/s}}$.
