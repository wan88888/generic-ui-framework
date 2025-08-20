# Generic UI Framework - Playwright 测试框架

一个基于 Playwright 的通用 UI 自动化测试框架，采用 Page Object Model 设计模式，提供可扩展和可维护的测试解决方案。

## 🚀 项目特性

- **Page Object Model**: 采用 POM 设计模式，提高代码复用性和可维护性
- **TypeScript 支持**: 完全使用 TypeScript 编写，提供类型安全和更好的开发体验
- **模块化设计**: 清晰的项目结构，易于扩展和维护
- **日志记录**: 集成日志系统，便于调试和问题追踪
- **浏览器管理**: 统一的浏览器上下文管理
- **数据驱动**: 支持外部数据文件驱动测试

## 📁 项目结构

```
generic-ui-framework/
├── data/                   # 测试数据文件
│   ├── products.json      # 产品数据
│   └── users.json         # 用户数据
├── pages/                  # Page Object 页面类
│   ├── basePage.ts        # 基础页面类
│   ├── loginPage.ts       # 登录页面类
│   └── inventoryPage.ts   # 库存页面类
├── tests/                  # 测试用例
│   ├── login.spec.ts      # 登录功能测试
│   └── inventory.spec.ts  # 库存功能测试
├── utils/                  # 工具类
│   ├── browserContext.ts  # 浏览器上下文管理
│   ├── logging.ts         # 日志工具
│   └── pageFactory.ts     # 页面工厂类
├── playwright.config.ts   # Playwright 配置文件
└── package.json           # 项目依赖配置
```

## 🛠️ 安装和设置

### 前置要求

- Node.js (版本 16 或更高)
- npm 或 yarn

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd generic-ui-framework
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **安装 Playwright 浏览器**
   ```bash
   npx playwright install
   ```

## 🧪 运行测试

### 运行所有测试
```bash
npx playwright test
```

### 运行特定测试文件
```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/inventory.spec.ts
```

### 以调试模式运行
```bash
npx playwright test --debug
```

### 查看测试报告
```bash
npx playwright show-report
```

## 📋 测试用例说明

### 登录功能测试 (`login.spec.ts`)
- **标准用户登录**: 验证有效用户能够成功登录
- **无效用户登录**: 验证无效用户登录失败并显示错误信息

### 库存功能测试 (`inventory.spec.ts`)
- **添加商品到购物车**: 验证商品能够成功添加到购物车
- **从购物车移除商品**: 验证商品能够从购物车中移除

## 🏗️ 架构设计

### Page Object Model

项目采用 Page Object Model 设计模式：

- **BasePage**: 提供通用的页面操作方法
- **LoginPage**: 封装登录页面的元素和操作
- **InventoryPage**: 封装库存页面的元素和操作

### 工具类

- **BrowserContext**: 管理浏览器实例的创建和销毁
- **PageFactory**: 使用工厂模式创建页面对象
- **Logger**: 提供统一的日志记录功能

## 📊 测试数据管理

测试数据存储在 `data/` 目录下的 JSON 文件中：

- `users.json`: 包含测试用户的凭据信息
- `products.json`: 包含产品相关的测试数据

## 🔧 配置说明

### Playwright 配置 (`playwright.config.ts`)

项目配置包括：
- 浏览器设置（Chromium、Firefox、Safari）
- 测试超时设置
- 报告生成配置
- 截图和视频录制设置

## 🚀 扩展指南

### 添加新的页面对象

1. 在 `pages/` 目录下创建新的页面类
2. 继承 `BasePage` 类
3. 在 `PageFactory` 中注册新页面
4. 编写对应的测试用例

### 添加新的测试用例

1. 在 `tests/` 目录下创建新的测试文件
2. 导入所需的页面对象和工具类
3. 编写测试逻辑
4. 更新测试数据（如需要）

## 📝 最佳实践

1. **保持页面对象的单一职责**: 每个页面类只负责对应页面的操作
2. **使用有意义的选择器**: 优先使用 data-test 属性作为选择器
3. **编写清晰的测试用例**: 测试用例应该易于理解和维护
4. **合理使用等待**: 避免使用固定延时，优先使用智能等待
5. **数据驱动测试**: 将测试数据与测试逻辑分离

## 🐛 故障排除

### 常见问题

1. **浏览器启动失败**: 确保已安装 Playwright 浏览器
2. **元素定位失败**: 检查选择器是否正确，页面是否已加载
3. **测试超时**: 调整 Playwright 配置中的超时设置

### 调试技巧

- 使用 `--debug` 模式逐步调试
- 查看生成的截图和视频
- 检查测试报告中的详细日志

## 📄 许可证

本项目采用 MIT 许可证。

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来改进这个项目。

---

**注意**: 这是一个通用的测试框架模板，可以根据具体项目需求进行定制和扩展。