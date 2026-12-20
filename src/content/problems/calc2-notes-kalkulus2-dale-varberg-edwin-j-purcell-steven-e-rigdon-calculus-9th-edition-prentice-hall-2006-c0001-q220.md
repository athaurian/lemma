---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.3"
paper_slug: "varberg-calculus-9e-ps03"
question_number: 59
question_label: "59"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 32)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source is a scanned page, so the figure is a monochrome raster crop of the original (no TikZ source exists)."
---

## Problem

59. The Pythagorean Theorem says that the areas $A$, $B$, and $C$ of the squares in Figure 19 satisfy $A+B=C$. Show that semicircles and equilateral triangles satisfy the same relation and then guess what a very general theorem says.

![Figure from the source page](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q220-fig1-fallback.png)

## Hint

The area of a figure drawn on a side is a constant (depending only on the shape) times the square of that side.

## Solution

Let the legs be $a$, $b$ and the hypotenuse $c$, so $a^2+b^2=c^2$.

**Semicircles** with diameters on the sides: $A=\frac{1}{2}\pi\left(\frac{a}{2}\right)^2=\frac{\pi}{8}a^2$, and similarly $B=\frac{\pi}{8}b^2$, $C=\frac{\pi}{8}c^2$. Then

$$A+B=\frac{\pi}{8}(a^2+b^2)=\frac{\pi}{8}c^2=C$$

**Equilateral triangles**: $A=\frac{\sqrt{3}}{4}a^2$, and similarly for $B$ and $C$, so again

$$A+B=\frac{\sqrt{3}}{4}(a^2+b^2)=\frac{\sqrt{3}}{4}c^2=C$$

**General guess:** any three *similar* figures erected on the sides of a right triangle satisfy $A+B=C$, because each area equals a constant $k$ times the square of the corresponding side, and then $ka^2+kb^2=kc^2$.
