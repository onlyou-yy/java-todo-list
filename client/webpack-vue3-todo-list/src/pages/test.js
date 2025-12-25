// 渲染表格
    render() {
      if (this.animationFrame) {
        cancelAnimationFrame(this.animationFrame)
      }

      this.animationFrame = requestAnimationFrame(() => {
        this.renderHeader()
        this.renderBody()
        if (this.showSummary) {
          this.renderSummary()
        }
      })
    },

    // 渲染表头
    renderHeader() {
      if (!this.headerCtx) return

      const ctx = this.headerCtx
      const canvas = this.$refs.headerCanvas

      // 清空画布
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // 绘制表头背景
      ctx.fillStyle = this.styles.headerBg
      ctx.fillRect(0, 0, this.totalWidth, this.headerHeight)

      // 绘制表头内容
      let x = 0
      this.columns.forEach((column, index) => {
        const width = this.columnWidths[index]

        // 绘制边框
        ctx.strokeStyle = this.styles.borderColor
        ctx.lineWidth = 1
        ctx.strokeRect(x, 0, width, this.headerHeight)

        // 绘制文本
        ctx.fillStyle = this.styles.headerTextColor
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const text = column.label || column.prop
        const textX = x + width / 2
        const textY = this.headerHeight / 2

        this.drawText(ctx, text, textX, textY, width - this.styles.padding * 2)

        x += width
      })
    },

    // 渲染表格主体
    renderBody() {
      if (!this.bodyCtx) return

      const ctx = this.bodyCtx
      const canvas = this.$refs.bodyCanvas

      // 清空画布
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (this.data.length === 0) {
        this.renderEmptyState(ctx)
        return
      }

      // 如果可见范围未初始化，先初始化
      if (this.startIndex === 0 && this.endIndex === 0) {
        this.updateVisibleRange()
      }

      // 检查渲染范围是否有效
      if (this.startIndex >= this.endIndex || this.startIndex >= this.data.length) {
        console.warn('渲染范围无效:', {
          startIndex: this.startIndex,
          endIndex: this.endIndex,
          dataLength: this.data.length
        })
        return
      }

      // 绘制可见行
      for (let i = this.startIndex; i < this.endIndex; i++) {
        if (i >= this.data.length) break

        const row = this.data[i]
        // 计算行在Canvas中的Y位置（相对于Canvas顶部）
        const y = (i - this.startIndex) * this.rowHeight
        const isEven = i % 2 === 1
        const isVisible = i >= this.visibleStartIndex && i < this.visibleEndIndex

        this.renderRow(ctx, row, i, y, isEven, isVisible)
      }

      // console.log('渲染表格主体:', {
      //   startIndex: this.startIndex,
      //   endIndex: this.endIndex,
      //   dataLength: this.data.length,
      //   scrollTop: this.scrollTop,
      //   containerHeight: this.containerHeight,
      //   renderedRows: this.endIndex - this.startIndex
      // })
    },

    // 渲染单行
    renderRow(ctx, row, rowIndex, y, isEven, isVisible) {
      const bgColor = isEven ? this.styles.evenRowBg : this.styles.rowBg

      // 绘制行背景
      ctx.fillStyle = bgColor
      ctx.fillRect(0, y, this.totalWidth, this.rowHeight)

      // 绘制单元格
      let x = 0
      this.columns.forEach((column, colIndex) => {
        const width = this.columnWidths[colIndex]

        // 绘制边框
        ctx.strokeStyle = this.styles.borderColor
        ctx.lineWidth = 1
        ctx.strokeRect(x, y, width, this.rowHeight)

        // 绘制单元格内容
        let cellValue = ''
        if (column.prop === '__index__') {
          cellValue = rowIndex + 1
        } else {
          cellValue = this.getCellValue(row, column)
        }

        ctx.fillStyle = this.styles.textColor
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'

        const textX = x + width / 2
        const textY = y + this.rowHeight / 2

        this.drawText(ctx, cellValue, textX, textY, width - this.styles.padding * 2)

        x += width
      })

    },

    // 设置高DPI支持
    setupHighDPI() {
      const canvases = [
        { canvas: this.$refs.headerCanvas, ctx: this.headerCtx },
        { canvas: this.$refs.bodyCanvas, ctx: this.bodyCtx }
      ]

      if (this.$refs.summaryCanvas) {
        canvases.push({ canvas: this.$refs.summaryCanvas, ctx: this.summaryCtx })
      }

      canvases.forEach(({ canvas, ctx }) => {
        if (!canvas || !ctx) return

        const dpr = window.devicePixelRatio || 1
        const currentWidth = canvas.width
        const currentHeight = canvas.height

        // 设置Canvas实际尺寸（高DPI）
        canvas.width = currentWidth * dpr
        canvas.height = currentHeight * dpr
        canvas.style.width = currentWidth + 'px'
        canvas.style.height = currentHeight + 'px'

        // 设置Canvas上下文
        ctx.scale(dpr, dpr)
        ctx.textBaseline = 'middle'
        ctx.font = `${this.styles.fontSize}px ${this.styles.fontFamily}`

      })
    },