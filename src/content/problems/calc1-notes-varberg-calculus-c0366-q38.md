---
id: "calc1-notes-varberg-calculus-c0366-q38"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "other"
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
has_diagram: false
has_illegible: true
audit_notes:
  - "The width column of Figure 24 is readable but the boundary-offset dimensions cannot be placed; the centroid is only approximate."
references:
  - kind: figure
    label: Figure 24
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 363

---

## Problem

The geographic center of a region (county, state, country) is defined to be the centroid of that region. Use the map in Figure 24 to approximate the geographic center of Illinois. All distances are approximate and are in miles. The given east-west distances are 20 miles apart. You will also need the distances between the eastern boundary of the state and the line running north/south that forms the eastern boundary of the state. Beginning with the northernmost dimensions, the distances are 13 and 10 miles, and beginning with the southernmost dimensions, the distances are 85 (at the southern tip), 50, 30, 25, 15, and 10 miles. Assume that all other east/west dimensions are measured from the easternmost boundary.

[ILLEGIBLE: Varberg Calculus, page 363 - Figure 24 - the placement of the boundary-offset distances (13, 10, 85, 50, 30, 25, 15, 10 miles) on the map cannot be recovered from the text layer. The east-west width column reads 140, 132, 139, 151, 184, 179, 192, 209, 212, 206, 191, 170, 167, 155, 137, 124, 95, 79, 58 from north to south, with total north-south extent 380 miles.]

## Hint

Treat Illinois as 19 horizontal strips 20 miles tall; the centroid of each strip is at half its width from the easternmost boundary.

## Solution

Reading the width column from south to north as the widths of 19 strips, each 20 miles tall (total 380 miles), the strip midpoints are at $y_i = 10 + 20i$ miles from the southern tip, with widths
$$58, 79, 95, 124, 137, 155, 167, 170, 191, 206, 212, 209, 192, 179, 184, 151, 139, 132, 140.$$
The total width sum is $\sum w_i = 2920$ miles. Then
$$\bar{y} \approx \frac{\sum w_i y_i}{\sum w_i} = \frac{10(2920) + 20(28417)}{2920} \approx \boxed{204.6} \text{ miles from the southern tip},$$
and, measuring each strip's centroid at $w_i/2$ from the easternmost boundary,
$$\bar{x} \approx \frac{\sum w_i^2/2}{\sum w_i} = \frac{483038/2}{2920} \approx \boxed{82.7} \text{ miles west of the easternmost boundary}.$$
These are approximations: the eastern boundary is slanted, and the offset distances given in the problem cannot be placed from the extraction, so $\bar{x}$ in particular is only rough.
