---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q172"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q172.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

27. (a) Find the area of the triangle having vertices $A(1, 0, 1)$, $B(0, 2, 3)$, and $C(2, 1, 0)$.

(b) Use the result of part (a) to find the length of the altitude from vertex $C$ to side $AB$.

## Hint

Area $= \tfrac{1}{2}\lVert\overrightarrow{AB}\times\overrightarrow{AC}\rVert$, and area also equals $\tfrac{1}{2}(\text{base})(\text{height})$.

## Solution

(a) $\overrightarrow{AB} = (-1, 2, 2)$ and $\overrightarrow{AC} = (1, 1, -1)$, so

$$\overrightarrow{AB}\times\overrightarrow{AC} = (-4, 1, -3)$$

and Area $= \tfrac{1}{2}\sqrt{16 + 1 + 9} = \tfrac{\sqrt{26}}{2}$.

(b) The base is $AB$ with $\lVert\overrightarrow{AB}\rVert = 3$. From Area $= \tfrac{1}{2}\cdot3\cdot h$,

$$h = \frac{2\,\text{Area}}{3} = \frac{\sqrt{26}}{3}.$$
