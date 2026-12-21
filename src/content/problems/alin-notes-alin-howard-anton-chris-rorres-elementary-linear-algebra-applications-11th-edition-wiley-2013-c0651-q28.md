---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.13 (Chaos)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1013"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 665 / book p. 651)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 781, Answers to Exercises)"
has_diagram: true
diagram_fallback: true
audit_notes:
  - "The source figure is a scanned raster of five 101 by 101 pixel cat-map images (letters A to E), so the diagram is a monochrome raster crop of the original page."
---

## Problem

Let $T$ be the Arnold's cat map applied five times in a row; that is, $T=\Gamma^{5}$. Figure Ex-14 represents four successive mappings of $T$ on the first image, each image having a resolution of $101\times 101$ pixels. The fifth mapping returns to the first image because this cat map has a period of 25. Explain how you might generate this particular sequence of images.

![Five 101 by 101 pixel images labelled A to E, each showing one letter sharply and the previous letters scattered](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q28-fig1-fallback.png)

## Hint

Since $\Pi(101)=25$, the map $T=\Gamma^{5}$ satisfies $T^{5}=\Gamma^{25}=I$ on the $101\times 101$ pixel grid. Build the images one letter at a time.

## Solution

On the $101\times 101$ pixel grid $\Pi(101)=25$, so $T^{5}=\Gamma^{25}$ is the identity and $T$ has order $5$ there.

Start with a $101\times 101$ array of white pixels and draw the letter "A" in black. Then repeat the following four times:

1. Apply $T$ to the current image, which scatters the existing black pixels.
2. Superimpose the next letter ("B", then "C", "D", "E") in black.

After the fifth application of $T$ the scattered pixels of "A" return exactly to their original places, with the pixels of "B" through "E" scattered in the background. Four further applications of $T$ produce the remaining images, since $T^{5}=I$.

## Rubric Notes

Official answer key: Begin with a $101\times 101$ array of white pixels and add the letter 'A' in black pixels to it. Apply the mapping to this image, which will scatter the black pixels throughout the image. Then superimpose the letter 'B' in black pixels onto this image. Apply the mapping again and then superimpose the letter 'C' in black pixels onto the resulting image. Repeat this procedure with the letters 'D' and 'E'. The next application of the mapping will return you to the letter 'A' with the pixels for the letters 'B' through 'E' scattered in the background. Four subsequent applications of $T$ to this image will produce the remaining images.
