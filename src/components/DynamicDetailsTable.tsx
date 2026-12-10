import React from 'react'

export interface DynamicTableRow {
  id?: string | null
  fieldLabel: string
  fieldValue: string
  fieldNotes?: string | null
  highlight?: boolean | null
}

export function DynamicDetailsTable({
  title,
  description,
  columns,
  rows,
}: {
  title?: string | null
  description?: string | null
  columns?: {
    column1Label?: string | null
    column2Label?: string | null
    column3Label?: string | null
  } | null
  rows?: DynamicTableRow[] | null
}) {
  if (!rows || rows.length === 0) {
    return null
  }

  const col1 = columns?.column1Label || 'Item / Field'
  const col2 = columns?.column2Label || 'Value / Details'
  const col3 = columns?.column3Label || 'Notes / Reference'
  const hasNotesColumn = rows.some((row) => Boolean(row.fieldNotes?.trim()))

  return (
    <section className="details-table-block" aria-label={title || 'Structured Details Table'}>
      <div className="details-table-header">
        <h2>{title || 'Structured Breakdown & Key Facts'}</h2>
        {description && <p>{description}</p>}
      </div>

      <div className="details-table-wrap">
        <table className="editorial-table">
          <thead>
            <tr>
              <th scope="col">{col1}</th>
              <th scope="col">{col2}</th>
              {hasNotesColumn && <th scope="col">{col3}</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={row.id ?? `${row.fieldLabel}-${idx}`}
                className={row.highlight ? 'editorial-table-row--highlight' : undefined}
              >
                <td data-label={col1} className="editorial-table-cell-key">
                  {row.fieldLabel}
                </td>
                <td data-label={col2} className="editorial-table-cell-value">
                  {row.fieldValue}
                </td>
                {hasNotesColumn && (
                  <td data-label={col3} className="editorial-table-cell-notes">
                    {row.fieldNotes || '—'}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
