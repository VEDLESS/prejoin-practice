-- Local SQL practice corresponding to selection, filters, sorting and joins.
-- Synthetic data, separate from the interactive SQLBolt exercises.
WITH users(id, name) AS (VALUES (1,'Sam'),(2,'Pat')),
documents(id, owner_id, title, pages) AS (
 VALUES (1,1,'Guide',4),(2,2,'Notes',1),(3,1,'Glossary',3)
)
SELECT DISTINCT u.name, d.title, d.pages
FROM documents AS d JOIN users AS u ON d.owner_id = u.id
WHERE d.pages BETWEEN 2 AND 5 AND d.title LIKE 'G%'
ORDER BY d.pages DESC LIMIT 5 OFFSET 0;
