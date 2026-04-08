/**
 * Trigger a browser download of a CSV file (no server).
 * @param {string} filename
 * @param {{ key: string, header: string }[]} columns
 * @param {Record<string, unknown>[]} rows
 */
export function downloadCsv(filename, columns, rows) {
  const escape = (v) => {
    const s = v == null ? '' : String(v)
    return `"${s.replace(/"/g, '""')}"`
  }
  const headerLine = columns.map((c) => escape(c.header)).join(',')
  const lines = rows.map((row) =>
    columns.map((c) => escape(row[c.key])).join(',')
  )
  const csv = [headerLine, ...lines].join('\r\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
