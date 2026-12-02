'use client'

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { MessageCircle, Plus, PinIcon } from 'lucide-react'

export function FinancialAiAssistantInterface() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Sidebar */}
      <div className="w-64 bg-white p-6 shadow-lg flex flex-col">
        <div className="flex flex-col items-center space-y-4 mb-8">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-13T8YY2GDQPXfRuPJKw3DXwCMOgTMu.png"
            alt="江苏科技大学 logo"
            className="w-full max-w-[200px]"
          />
          <span className="text-xl font-bold text-gray-800 text-center">科基E定行AI管家</span>
        </div>
        <Button className="w-full mb-4 bg-blue-500 hover:bg-blue-600 text-white" size="lg">
          <Plus className="mr-2 h-4 w-4" /> 新对话
        </Button>
        <Button className="w-full mb-4 text-gray-600 hover:bg-gray-100" variant="ghost" size="lg">
          <PinIcon className="mr-2 h-4 w-4" /> 置顶对话
        </Button>
        <ScrollArea className="flex-1 -mx-6 px-6">
          <div className="space-y-2">
            <Button variant="ghost" className="w-full justify-start text-left">
              <MessageCircle className="mr-2 h-4 w-4" />
              如何制定个人理财计划？
            </Button>
            <Button variant="ghost" className="w-full justify-start text-left">
              <MessageCircle className="mr-2 h-4 w-4" />
              股票投资的基本策略有哪些？
            </Button>
            <Button variant="ghost" className="w-full justify-start text-left">
              <MessageCircle className="mr-2 h-4 w-4" />
              如何解读公司财务报表？
            </Button>
            <Button variant="ghost" className="w-full justify-start text-left">
              <MessageCircle className="mr-2 h-4 w-4" />
              什么是风险管理？
            </Button>
            <Button variant="ghost" className="w-full justify-start text-left">
              <MessageCircle className="mr-2 h-4 w-4" />
              如何评估一个投资项目的可行性？
            </Button>
          </div>
        </ScrollArea>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="max-w-3xl w-full space-y-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">你好，我是科基E定行智能金融AI管家</h1>
              <p className="text-xl text-gray-600 mb-6">准备好了吗？我随时可以开始为您服务！</p>
              <Button className="text-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-colors" variant="outline" size="lg">
                智能金融分析 →
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col items-center">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-AopTpdAWyqzLOQQswFibUn3wURR3Uq.png" 
                    alt="金融顾问图标" 
                    className="w-12 h-12 mb-4"
                  />
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">金融顾问</h2>
                  <p className="text-gray-600 text-center">为您提供专业的金融建议和策略</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col items-center">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-n0bzTCz81k8gI28VIp99xQEM9KX1WO.png" 
                    alt="文档分析师图标" 
                    className="w-12 h-12 mb-4"
                  />
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">文档分析师</h2>
                  <p className="text-gray-600 text-center">快速分析和总结金融文档</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex flex-col items-center">
                  <img 
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-W6ViaMdkOF8NDOcHuCHLNYjMp23Q7B.png" 
                    alt="时事分析师图标" 
                    className="w-12 h-12 mb-4"
                  />
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">时事分析师</h2>
                  <p className="text-gray-600 text-center">解读最新金融新闻和市场动态</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Chat input at the bottom */}
        <div className="p-6 bg-white border-t border-gray-200">
          <div className="max-w-3xl mx-auto flex items-center space-x-4">
            <Button size="icon" variant="outline" className="text-gray-500 hover:text-blue-500 hover:border-blue-500">
              🎙️
            </Button>
            <Input 
              className="flex-1 border-2 border-gray-200 focus:border-blue-500 transition-colors" 
              placeholder="输入您的金融问题，按回车发送" 
              aria-label="输入您的金融问题"
            />
            <Button size="icon" variant="outline" className="text-gray-500 hover:text-blue-500 hover:border-blue-500">
              📎
            </Button>
            <Button size="icon" className="bg-blue-500 hover:bg-blue-600 text-white">
              📤
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}