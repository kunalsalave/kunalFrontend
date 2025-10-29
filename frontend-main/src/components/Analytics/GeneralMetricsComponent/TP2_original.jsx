return (
    <div className="flex h-screen">
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} navigate={navigate} />

      <div className="flex-1 flex flex-col bg-[rgb(250,250,250)]">

        <div className="overflow-y-auto">
          {/* Header with range filter and export */}
          {/* <div className="top-0 left-0 right-0 flex items-center justify-between gap-2 bg-white border-b border-[#E4E4E7] p-4 w-full">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/analytics', { state: { tab: 'general' } })}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 px-1 py-2"
              >
                <svg width="18" height="11" viewBox="0 0 18 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.5 5.50065L5.66667 9.66732M1.5 5.50065L5.66667 1.33398M1.5 5.50065H16.5" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <div className="flex items-center gap-3">
                <div className="bg-[#F5A524] p-2 rounded-lg">
                  <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5.64317 9.85772L10.3572 5.14367M3.87571 6.91125L2.6972 8.08976C1.39546 9.39151 1.39508 11.5022 2.69682 12.804C3.99857 14.1057 6.10975 14.1053 7.4115 12.8036L8.58875 11.6252M7.41074 3.37541L8.58926 2.1969C9.891 0.89515 12.0013 0.895383 13.303 2.19713C14.6048 3.49888 14.6047 5.60945 13.303 6.91119L12.1251 8.08967" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <span className="font-bold">Top Performing Content</span>
              </div>
            </div>
            <div className="flex justify-center items-center ">
              <div className="flex items-center gap-4">
                <select
                  className="rounded-xl border border-[#D4D4D8] p-2 text-sm bg-[#F4F4F5]"
                  value={range}
                  onChange={(e) => handleDateRangeChange(e.target.value)}
                >
                  <option value="7daysAgo">Last 7 days</option>
                  <option value="30daysAgo">Last 30 days</option>
                  <option value="90daysAgo">Last 90 days</option>
                </select>
                <button
                  className="px-4 py-2 bg-[#6366F1] text-white rounded-xl text-sm"
                  onClick={handleExport}
                >
                  Export as CSV
                </button>
                </div>
            </div>
          </div> */}
          <Header title={"Top Performing Content"} />

          <div className="bg-white rounded-xl p-6 overflow-y-auto overflow-x-hidden w-full">

            <div className="mb-8">
              <div className="flex items-center gap-2">
                <div className="bg-[#7828C8] px-2 py-3 rounded-xl">
                  <svg width="16" height="10" viewBox="0 0 16 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.6677 0.832031L9.7959 5.77995C9.7084 5.86881 9.66416 5.91334 9.625 5.94839C8.9922 6.51479 8.03531 6.5148 7.40251 5.94841C7.36333 5.91334 7.31876 5.86885 7.23121 5.77994C7.14368 5.69103 7.09988 5.64655 7.06071 5.61149C6.42791 5.0451 5.47062 5.0451 4.83782 5.61149C4.79874 5.64647 4.75509 5.69081 4.66797 5.77929L1.33398 9.16536M14.6677 0.832031L14.6673 5.83203M14.6677 0.832031H9.66732" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  Content Performance
                </div>
              </div>
              <div className="text-gray-600 text-sm mt-3">
                Detailed metrics for each Home page
              </div>
            </div>
            <div className="w-full flex flex-col justify-center items-center overflow-x-hidden">
              <div className="w-full p-2">
                <div className="text-sm font-bold text-black mb-4 flex items-center justify-start">Filter</div>
                <div className="flex flex-col sm:flex-row gap-4">

                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">Content Type</label>
                    <Dropdown>
                      <DropdownTrigger>
                        <Button
                          variant="flat"
                          className="w-full justify-between rounded-xl border px-4 py-2 text-sm bg-[#E4E4E7] h-10"
                          endContent={
                            <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M11.2807 0.964844L6.93404 5.31151C6.0007 6.24485 6.0007 6.24484 5.06737 5.31151L0.720703 0.964844" stroke="#11181C" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          }
                        >
                          {contentType}
                        </Button>
                      </DropdownTrigger>
                      <DropdownMenu
                        aria-label="Content Type Selection"
                        onAction={(key) => setContentType(key)}
                      >
                        <DropdownItem key="All Type">All Type</DropdownItem>
                        <DropdownItem key="Image">Image</DropdownItem>
                        <DropdownItem key="Video">Video</DropdownItem>
                        <DropdownItem key="Album">Album</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </div>

                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">Ranked By</label>
                    <Dropdown>
                      <DropdownTrigger>
                        <Button
                          variant="flat"
                          className="w-full justify-between rounded-xl border px-4 py-2 text-sm bg-[#E4E4E7] h-10"
                          endContent={
                            <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M11.2807 0.964844L6.93404 5.31151C6.0007 6.24485 6.0007 6.24484 5.06737 5.31151L0.720703 0.964844" stroke="#11181C" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          }
                        >
                          {rankedByType}
                        </Button>
                      </DropdownTrigger>
                      <DropdownMenu
                        aria-label="Ranked By Selection"
                        onAction={(key) => setRankedByType(key)}
                      >
                        <DropdownItem key="Clicks">Clicks</DropdownItem>
                        <DropdownItem key="CTR">CTR</DropdownItem>
                        <DropdownItem key="Shares">Shares</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </div>

                  <div className="flex-1">
                    <label className="block text-xs text-gray-500 mb-1">Device</label>
                    <Dropdown>
                      <DropdownTrigger>
                        <Button
                          variant="flat"
                          className="w-full justify-between rounded-xl border px-4 py-2 text-sm bg-[#E4E4E7] h-10"
                          endContent={
                            <svg width="12" height="7" viewBox="0 0 12 7" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M11.2807 0.964844L6.93404 5.31151C6.0007 6.24485 6.0007 6.24484 5.06737 5.31151L0.720703 0.964844" stroke="#11181C" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          }
                        >
                          {deviceType}
                        </Button>
                      </DropdownTrigger>
                      <DropdownMenu
                        aria-label="Device Selection"
                        onAction={(key) => setDeviceType(key)}
                      >
                        <DropdownItem key="All Device">All Device</DropdownItem>
                        <DropdownItem key="Mobile">Mobile</DropdownItem>
                        <DropdownItem key="Desktop">Desktop</DropdownItem>
                        <DropdownItem key="Tablet">Tablet</DropdownItem>
                      </DropdownMenu>
                    </Dropdown>
                  </div>
                </div>
              </div>
              <div className="w-full">
                {/* <Table
                shadow="none"
                className=""
                classNames={{
                  wrapper: "min-h-[400px] border-none shadow-none p-0 m-0 overflow-auto",
                  // table: "overflow-x-auto ", // Set minimum width and allow auto width to force horizontal scroll
                  th: "text-base font-semibold whitespace-nowrap",
                  td: "whitespace-nowrap",
                }}
                bottomContent={
                  detailedComponentData.length > rowsPerPage && (
                    <div className="flex w-full justify-center">
                      <Pagination
                        isCompact
                        showControls
                        showShadow
                        color="primary"
                        page={page}
                        total={totalPages}
                        onChange={setPage}
                      />
                    </div>
                  )
                }
              >
                <TableHeader>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[80px]">RANKING</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[200px]">CONTENT</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[120px]">TYPE</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[120px]">CREATED ON</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[100px]">DEVICE</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[120px]">TOTAL CLICKS</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[120px]">PAGE VIEWS</TableColumn>
                  <TableColumn className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs min-w-[100px]">CTR IN %</TableColumn>
                </TableHeader>
                <TableBody
                  emptyContent={
                    <div className="text-center py-10">
                      <p className="text-gray-400">
                        {loading ? 'Loading data...' : 'No data available'}
                      </p>
                    </div>
                  }
                >
                  {detailedComponentData
                    .slice((page - 1) * rowsPerPage, page * rowsPerPage)
                    .map((item, index) => (
                      <TableRow key={index} className="hover:bg-gray-50">
                        <TableCell className="text-sm text-gray-900 font-medium">
                          #{(page - 1) * rowsPerPage + index + 1}
                        </TableCell>
                        <TableCell className="text-sm text-gray-900">
                          <div className="max-w-[180px] truncate">
                            {item?.props?.title || item.title || 'Untitled'}
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-900">
                          <div className="flex items-center gap-2">
                            <div 
                              className="p-1 rounded flex items-center justify-center" 
                              style={{ backgroundColor: getTypeIcon(item.component_type)?.color || '#F5A524' }}
                            >
                              {getTypeIcon(item.component_type)?.icon || getTypeIcon('image').icon}
                            </div>
                            <span className="capitalize">{item.component_type || 'Unknown'}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm text-gray-900">
                          {item.schedule_start ? new Date(item.schedule_start).toLocaleDateString() : 'N/A'}
                        </TableCell>
                        <TableCell className="text-sm text-gray-900 capitalize">
                          {item.device || 'N/A'}
                        </TableCell>
                        <TableCell className="text-sm text-gray-900">
                          {(item.clicks || 0).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-sm text-gray-900">
                          {(item.pageViews || 0).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-sm text-gray-900">
                          {(item.ctr || 0).toFixed(2)}%
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table> */}

                <Table
                  classNames={{
                    wrapper: "min-h-[400px] w-[500px] border-none shadow-none p-0 m-0 overflow-auto",
                    table: "", // Set minimum width and allow auto width to force horizontal scroll
                    // th: "text-base font-semibold whitespace-nowrap",
                    // td: "whitespace-nowrap",
                  }}
                  className="p-2 overflow-auto"
                >
                  <TableHeader columns={columns}>
                    {(column) => (
                      <TableColumn
                        key={column.key}
                        className="bg-[#F4F4F5] text-gray-500 font-medium uppercase text-xs"
                      >
                        {column.label}
                      </TableColumn>
                    )}
                  </TableHeader>
                  <TableBody>

                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div >
  );