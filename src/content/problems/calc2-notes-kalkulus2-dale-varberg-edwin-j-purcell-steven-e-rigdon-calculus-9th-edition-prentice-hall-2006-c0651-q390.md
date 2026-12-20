---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q390"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 390
question_label: "13.3 Exercise 45"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Figure 19 shows a contour map for the depth of a river between a dam and a bridge. Approximate the volume of water between the dam and the bridge. Hint: Slice the river into eleven 100-feet sections parallel to the bridge and assume cross-sections are isosceles triangles. The river is approximately 300 feet wide by the dam and 175 feet wide by the bridge.

## Hint

For each 100-foot slice, the cross-section is an isosceles triangle with area $\frac{1}{2}$(width)(depth). Read the width from the linear taper and the depth from the isobaths.

## Solution

Slice the 1100-foot reach into eleven sections of length $100$ ft. For each slice the cross-section is an isosceles triangle of area $\frac{1}{2}w\,d$, where $w$ is the river width and $d$ the depth at the center. The width tapers linearly from $300$ ft at the dam to $175$ ft at the bridge, $w(x)=300-\frac{125}{1100}x$.

Reading the isobaths of Figure 19 along the center line: the depth is about $40$ ft near the dam (the closed $40$ ft contour), then $30$ ft, then $20$ ft, and about $10$ ft near the bridge. Taking slice midpoints at $x=50,150,\dots,1050$ and depths roughly $40,40,30,30,20,20,20,10,10,10,10$ ft:

| Slice | $x$ (ft) | $w$ (ft) | $d$ (ft) | $\frac{1}{2}wd\cdot 100$ (ft$^3$) |
| --- | --- | --- | --- | --- |
| 1 | 50 | 294 | 40 | 588,000 |
| 2 | 150 | 283 | 40 | 566,000 |
| 3 | 250 | 272 | 30 | 407,400 |
| 4 | 350 | 260 | 30 | 390,300 |
| 5 | 450 | 249 | 20 | 248,900 |
| 6 | 550 | 238 | 20 | 237,500 |
| 7 | 650 | 226 | 20 | 226,100 |
| 8 | 750 | 215 | 10 | 107,400 |
| 9 | 850 | 203 | 10 | 101,700 |
| 10 | 950 | 192 | 10 | 96,000 |
| 11 | 1050 | 181 | 10 | 90,350 |

Adding,
$$V\approx 3.06\times 10^{6}\ \text{cubic feet},$$
that is, about $3.1$ million cubic feet (roughly 23 million gallons). The estimate is only as good as the isobath readings.
