---
id: "calc1-notes-varberg-calculus-c0366-q38"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.6 - Moments and Center of Mass"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 38
question_label: "6.6 Exercise 38"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q38.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 363)"
rubric_files: []
has_diagram: true
diagram_fallback: false
has_illegible: false
audit_notes:
  - "The boundary offsets are assigned to the two northernmost and six southernmost strips in the order the problem lists them, which is an interpretation of the text."
references:
  - kind: figure
    label: Figure 24
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363

---

## Problem

The geographic center of a region (county, state, country) is defined to be the centroid of that region. Use the map in Figure 24 to approximate the geographic center of Illinois. All distances are approximate and are in miles. The given east-west distances are 20 miles apart. You will also need the distances between the eastern boundary of the state and the line running north/south that forms the eastern boundary of the state. Beginning with the northernmost dimensions, the distances are 13 and 10 miles, and beginning with the southernmost dimensions, the distances are 85 (at the southern tip), 50, 30, 25, 15, and 10 miles. Assume that all other east/west dimensions are measured from the easternmost boundary. <!-- docstyle:ignore STRUCT-ENUM, TENSE-FUTURE, STRUCT-PROSE -->

![Figure 24: map of Illinois with a north/south reference line along the easternmost boundary and east-west widths at 20 mile intervals](/diagrams/calc1-notes-varberg-calculus-c0366-q38-fig1.svg)

Figure 24 shows Illinois with a north/south reference line along its easternmost boundary, a total north/south extent of 380 miles, and a column of east-west widths at 20 mile intervals. The widths, from north to south in miles, are

$$140,\ 132,\ 139,\ 151,\ 184,\ 179,\ 192,\ 209,\ 212,\ 206,\ 191,\ 170,\ 167,\ 155,\ 137,\ 124,\ 95,\ 79,\ 58.$$

## Hint

Treat Illinois as 19 horizontal strips 20 miles tall. Each strip's centroid is at half its width from its western edge, and the boundary offsets locate the eastern edge relative to the reference line.

## Solution

Reading the width column from south to north as the widths of 19 strips, each 20 miles tall (total 380 miles), the strip midpoints are at $y_i = 10 + 20i$ miles from the southern tip, with widths
$$58, 79, 95, 124, 137, 155, 167, 170, 191, 206, 212, 209, 192, 179, 184, 151, 139, 132, 140.$$
The total width sum is $\sum w_i = 2920$ miles. Then
$$\bar{y} \approx \frac{\sum w_i y_i}{\sum w_i} = \frac{10(2920) + 20(28417)}{2920} \approx \boxed{204.6} \text{ miles from the southern tip},$$
and, measuring each strip's centroid at $w_i/2$ from the easternmost boundary,
$$\bar{x} \approx \frac{\sum w_i^2/2}{\sum w_i} = \frac{483038/2}{2920} \approx \boxed{82.7} \text{ miles west of the easternmost boundary}.$$

The eastern boundary of the state is not on the reference line at every latitude. The problem states its distance from the line as $13, 10$ miles at the two northernmost strips and as $85, 50, 30, 25, 15, 10$ miles at the six southernmost strips, with 0 elsewhere. A strip of width $w_i$ whose eastern boundary is $d_i$ miles west of the line has its centroid at $d_i + w_i/2$ miles west of the line, so
$$\bar{x} \approx \frac{\sum (w_i d_i + w_i^2/2)}{\sum w_i} = \frac{21575 + 241519}{2920} \approx \boxed{90.1} \text{ miles west of the line}.$$
The geographic center is about 90 miles west of the reference line and about 205 miles north of the southern tip.

These are approximations. The widths are read from a sketch at 20 mile intervals, and the boundary offsets are assigned to strips in the order the problem lists them.
